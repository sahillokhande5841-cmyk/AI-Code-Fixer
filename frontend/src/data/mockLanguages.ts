import { SupportedLanguage } from '../types';

export const SUPPORTED_LANGUAGES: SupportedLanguage[] = [
  {
    id: 'python',
    name: 'Python',
    extension: '.py',
    monacoLanguage: 'python',
    version: '3.12',
    defaultCode: `def calculate_average_score(scores_list):
    """
    Calculates the average score for student submissions.
    Contains subtle division by zero and mutable default argument bugs.
    """
    def append_bonus(scores=[]):
        scores.append(5.0)
        return scores

    if not scores_list:
        return 0

    total = sum(scores_list)
    average = total / len(scores_list)
    return round(average, 2)

# Test run
student_scores = [88.5, 92.0, 79.5, 95.0]
print("Class Average:", calculate_average_score(student_scores))
`,
    sampleErrorCode: `import math

def calculate_compound_interest(principal, rate, times_per_year, years):
    # BUG 1: Potential TypeError if numeric types are passed as string
    # BUG 2: ZeroDivisionError if times_per_year is 0
    # BUG 3: Unhandled ValueError on negative time horizon
    if years < 0:
        raise ValueError("Years cannot be negative")
        
    rate_factor = 1 + (rate / times_per_year)
    exponent = times_per_year * years
    
    amount = principal * math.pow(rate_factor, exponent)
    interest_earned = amount - principal
    
    # Bug: Returning unformatted float with precision artifacts
    return {
        "final_amount": amount,
        "interest": interest_earned,
        "metrics": metrics_cache[principal] # NameError: metrics_cache is not defined
    }

# Invocation causing crash
result = calculate_compound_interest(10000, 0.05, 0, 5)
print(result)
`
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    extension: '.ts',
    monacoLanguage: 'typescript',
    version: '5.4',
    defaultCode: `interface UserSession {
  userId: string;
  token: string;
  expiresAt: number;
  permissions?: string[];
}

export function validateSession(session: UserSession | null): boolean {
  // Check session validity
  if (!session) {
    return false;
  }
  
  const now = Date.now();
  return session.expiresAt > now;
}
`,
    sampleErrorCode: `interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity?: number;
}

interface OrderSummary {
  orderId: string;
  items: OrderItem[];
  discountCode?: string;
}

export function calculateOrderTotal(order: OrderSummary): number {
  // BUG: Attempting to access property of undefined if items array is empty or undefined
  // BUG: quantity can be undefined causing NaN multiplication
  const subtotal = order.items.reduce((acc, item) => {
    return acc + (item.price * item.quantity); // NaN risk if quantity is undefined
  }, 0);

  let discount = 0;
  if (order.discountCode.toUpperCase() === "SAVE20") { // TypeError: Cannot read properties of undefined (reading 'toUpperCase')
    discount = subtotal * 0.2;
  }

  return subtotal - discount;
}
`
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    extension: '.js',
    monacoLanguage: 'javascript',
    version: 'ES2024',
    defaultCode: `// Async data fetcher with race condition
async function fetchUserDashboard(userId) {
  try {
    const response = await fetch(\`/api/v1/users/\${userId}\`);
    if (!response.ok) {
      throw new Error('Network response failed');
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Failed to retrieve dashboard:', error);
    return null;
  }
}
`,
    sampleErrorCode: `// Memory leak via uncleaned event listener & closure
function initializeEventStream(elementId) {
  const element = document.getElementById(elementId);
  const buffer = [];

  const handleStreamData = (event) => {
    buffer.push(event.detail);
    if (buffer.length > 1000) {
      buffer.shift();
    }
    // Bug: accessing innerText on null element when unmounted
    element.innerText = \`Received \${buffer.length} events\`;
  };

  window.addEventListener('socket-message', handleStreamData);
  // Missing cleanup / removeEventListener
}
`
  },
  {
    id: 'go',
    name: 'Go',
    extension: '.go',
    monacoLanguage: 'go',
    version: '1.22',
    defaultCode: `package main

import (
	"fmt"
	"sync"
)

func processTasks(tasks []int) int {
	var wg sync.WaitGroup
	total := 0
	var mu sync.Mutex

	for _, task := range tasks {
		wg.Add(1)
		go func(val int) {
			defer wg.Done()
			mu.Lock()
			total += val * 2
			mu.Unlock()
		}(task)
	}

	wg.Wait()
	return total
}

func main() {
	numbers := []int{1, 2, 3, 4, 5}
	fmt.Println("Result:", processTasks(numbers))
}
`,
    sampleErrorCode: `package main

import (
	"fmt"
	"sync"
)

// BUG: Data race on shared counter variable without mutex or atomic operations
// BUG: Goroutine capturing loop variable 'item' by reference
func ProcessItemsConcurrently(items []string) map[string]int {
	results := make(map[string]int) // concurrent map writes cause fatal crash in Go runtime
	var wg sync.WaitGroup

	for _, item := range items {
		wg.Add(1)
		go func() {
			defer wg.Done()
			// Fatal: concurrent map read and map write
			results[item] = len(item)
		}()
	}

	wg.Wait()
	return results
}
`
  },
  {
    id: 'rust',
    name: 'Rust',
    extension: '.rs',
    monacoLanguage: 'rust',
    version: '1.77',
    defaultCode: `pub struct BufferManager {
    capacity: usize,
    buffer: Vec<u8>,
}

impl BufferManager {
    pub fn new(capacity: usize) -> Self {
        Self {
            capacity,
            buffer: Vec::with_capacity(capacity),
        }
    }

    pub fn write_bytes(&mut self, data: &[u8]) -> Result<usize, &'static str> {
        if self.buffer.len() + data.len() > self.capacity {
            return Err("Buffer capacity exceeded");
        }
        self.buffer.extend_from_slice(data);
        Ok(data.len())
    }
}
`,
    sampleErrorCode: `fn find_longest_word<'a>(sentence: &'a str) -> Option<&'a str> {
    let words = sentence.split_whitespace();
    // Borrow checker issue and unhandled empty iterator
    let mut longest: Option<&str> = None;
    
    for word in words {
        match longest {
            Some(curr) if word.len() > curr.len() => {
                longest = Some(word);
            }
            None => {
                longest = Some(word);
            }
            _ => ()
        }
    }
    longest
}
`
  },
  {
    id: 'java',
    name: 'Java',
    extension: '.java',
    monacoLanguage: 'java',
    version: 'OpenJDK 21',
    defaultCode: `package com.aicodefixer.service;

import java.util.List;
import java.util.Optional;

public class UserService {
    public Optional<String> findUserEmail(List<String> userList, String targetId) {
        if (userList == null || targetId == null) {
            return Optional.empty();
        }
        return userList.stream()
                .filter(u -> u.startsWith(targetId))
                .findFirst();
    }
}
`,
    sampleErrorCode: `public class PaymentProcessor {
    private Double accountBalance;

    public boolean processTransaction(Double amount) {
        // BUG 1: NullPointerException if accountBalance is null (unboxing Double)
        // BUG 2: Float precision issues using Double for monetary values
        if (accountBalance >= amount) {
            accountBalance -= amount;
            return true;
        }
        return false;
    }
}
`
  },
  {
    id: 'cpp',
    name: 'C++',
    extension: '.cpp',
    monacoLanguage: 'cpp',
    version: 'C++20',
    defaultCode: `#include <iostream>
#include <vector>
#include <memory>

class TaskRunner {
public:
    void execute(const std::vector<int>& data) {
        for (const auto& item : data) {
            std::cout << "Processing: " << item << std::endl;
        }
    }
};
`,
    sampleErrorCode: `#include <vector>

int* createDanglingPointer() {
    int localArray[10] = {1, 2, 3, 4, 5};
    // BUG: Returning address of stack memory allocated locally
    return &localArray[0];
}
`
  }
];
