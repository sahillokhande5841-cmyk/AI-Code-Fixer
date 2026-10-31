import { DebuggingSession } from '../types';

export const MOCK_SESSIONS: DebuggingSession[] = [
  {
    id: 'dbg-8901',
    title: 'TypeError: Cannot read properties of undefined (reading toUpperCase)',
    projectName: 'E-Commerce Checkout Core',
    projectId: 'proj-1',
    language: 'TypeScript',
    errorType: 'TypeError',
    errorCategory: 'Type',
    severity: 'critical',
    status: 'fixed',
    date: '2026-10-31',
    timestamp: '11:42 AM',
    executionTime: '342ms',
    fixAccuracy: 99.4,
    summary: 'Uncaught TypeError in calculateOrderTotal when discountCode is optional or omitted in the payload.',
    location: {
      file: 'src/services/pricing.ts',
      line: 23,
      column: 17,
      endLine: 23,
      endColumn: 32
    },
    rootCause: 'The field discountCode is marked optional (discountCode?: string) in OrderSummary interface. However, the logic invoked .toUpperCase() directly without null-safety or optional chaining, triggering an uncaught runtime TypeError whenever orders with no discount applied were evaluated.',
    suggestedSolution: 'Utilize optional chaining (order.discountCode?.toUpperCase()) and provide a fallback null check before executing promo coupon validation logic. Furthermore, guard order.items against undefined and add null checks for quantity multiplication.',
    aiExplanation: 'Static AST analysis reveals an unsafe property dereference on an optional string property. In TypeScript/JavaScript runtime, invoking a member method on an undefined reference generates an unhandled exception that halts the event loop for that promise microtask. Refactoring with safe optional chaining and default fallback values guarantees deterministic calculation behavior even when partial payloads are submitted.',
    originalCode: `interface OrderItem {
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
  if (!order || !order.items) {
    return 0;
  }

  // BUG 1: quantity might be undefined causing NaN accumulation
  const subtotal = order.items.reduce((acc, item) => {
    return acc + (item.price * item.quantity);
  }, 0);

  let discount = 0;
  // BUG 2: Uncaught TypeError if discountCode is undefined
  if (order.discountCode.toUpperCase() === "SAVE20") {
    discount = subtotal * 0.2;
  }

  return Math.max(0, subtotal - discount);
}`,
    correctedCode: `interface OrderItem {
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
  if (!order || !Array.isArray(order.items)) {
    return 0;
  }

  // FIX 1: Provide safe fallback value (item.quantity ?? 1)
  const subtotal = order.items.reduce((acc, item) => {
    const qty = Math.max(0, item.quantity ?? 1);
    const unitPrice = Math.max(0, item.price ?? 0);
    return acc + (unitPrice * qty);
  }, 0);

  let discount = 0;
  // FIX 2: Safe optional chaining and case-insensitive comparison
  if (order.discountCode?.trim().toUpperCase() === "SAVE20") {
    discount = subtotal * 0.2;
  }

  return Math.max(0, Number((subtotal - discount).toFixed(2)));
}`,
    changes: [
      {
        type: 'modification',
        line: 15,
        description: 'Added Array.isArray check to prevent iteration on malformed item lists.'
      },
      {
        type: 'modification',
        line: 19,
        description: 'Sanitized quantity with null-coalescing fallback (item.quantity ?? 1).'
      },
      {
        type: 'modification',
        line: 26,
        description: 'Replaced direct call with optional chaining order.discountCode?.trim().toUpperCase().'
      },
      {
        type: 'addition',
        line: 30,
        description: 'Added 2-decimal precision rounding to avoid floating-point monetary artifacts.'
      }
    ]
  },
  {
    id: 'dbg-8902',
    title: 'ZeroDivisionError and Mutable Default Argument in Compound Rate Calculation',
    projectName: 'FinTech Algorithmic Engine',
    projectId: 'proj-2',
    language: 'Python',
    errorType: 'ZeroDivisionError',
    errorCategory: 'Runtime',
    severity: 'critical',
    status: 'fixed',
    date: '2026-10-31',
    timestamp: '10:15 AM',
    executionTime: '210ms',
    fixAccuracy: 98.9,
    summary: 'Crash on divide-by-zero when compound frequency is zero, along with an undefined metrics_cache reference.',
    location: {
      file: 'algorithms/rates.py',
      line: 12,
      column: 26,
      endLine: 12,
      endColumn: 45
    },
    rootCause: 'times_per_year was passed as 0 into math formula (rate / times_per_year). Python does not permit float division by zero. Additionally, line 23 references a non-existent global metrics_cache variable.',
    suggestedSolution: 'Validate input arguments: verify times_per_year > 0 and principal >= 0. Return Decimal calculations for exact financial precision and instantiate local metrics dictionary.',
    aiExplanation: 'Division by zero triggers a fatal interpreter exception. Financial engines require strict input contract validation and exact representation using Python standard library decimal.Decimal instead of native 64-bit IEEE-754 floats to eliminate floating point rounding drift.',
    originalCode: `import math

def calculate_compound_interest(principal, rate, times_per_year, years):
    if years < 0:
        raise ValueError("Years cannot be negative")
        
    rate_factor = 1 + (rate / times_per_year)
    exponent = times_per_year * years
    
    amount = principal * math.pow(rate_factor, exponent)
    interest_earned = amount - principal
    
    return {
        "final_amount": amount,
        "interest": interest_earned,
        "metrics": metrics_cache[principal] # NameError
    }`,
    correctedCode: `from decimal import Decimal, ROUND_HALF_UP

def calculate_compound_interest(principal: float, rate: float, times_per_year: int, years: float) -> dict:
    if years < 0:
        raise ValueError("Years cannot be negative")
    if times_per_year <= 0:
        raise ValueError("Compound frequency 'times_per_year' must be greater than zero")
    if principal < 0:
        raise ValueError("Principal must be non-negative")
        
    p = Decimal(str(principal))
    r = Decimal(str(rate))
    n = Decimal(str(times_per_year))
    t = Decimal(str(years))

    rate_factor = Decimal(1) + (r / n)
    exponent = n * t
    
    amount = (p * (rate_factor ** exponent)).quantize(Decimal('.01'), rounding=ROUND_HALF_UP)
    interest_earned = (amount - p).quantize(Decimal('.01'), rounding=ROUND_HALF_UP)
    
    return {
        "final_amount": float(amount),
        "interest": float(interest_earned),
        "metrics": {
            "compound_frequency": times_per_year,
            "annual_rate_percent": float(r * 100)
        }
    }`,
    changes: [
      {
        type: 'addition',
        line: 6,
        description: 'Enforced times_per_year > 0 validation guard to eliminate ZeroDivisionError.'
      },
      {
        type: 'modification',
        line: 10,
        description: 'Switched to Decimal for exact precision monetary calculations.'
      },
      {
        type: 'modification',
        line: 21,
        description: 'Replaced missing metrics_cache with safe local dictionary telemetry.'
      }
    ]
  },
  {
    id: 'dbg-8903',
    title: 'Data Race: Concurrent Map Writes in Goroutine Worker Group',
    projectName: 'High-Throughput Ingestion Pipeline',
    projectId: 'proj-4',
    language: 'Go',
    errorType: 'DataRaceError',
    errorCategory: 'Concurrency',
    severity: 'critical',
    status: 'fixed',
    date: '2026-10-30',
    timestamp: '04:18 PM',
    executionTime: '480ms',
    fixAccuracy: 99.7,
    summary: 'Fatal runtime crash: "fatal error: concurrent map writes" during parallel item processing.',
    location: {
      file: 'pipeline/worker.go',
      line: 22,
      column: 11,
      endLine: 22,
      endColumn: 30
    },
    rootCause: 'Go standard maps are not safe for concurrent usage. Multiple goroutines simultaneously attempted to insert key-value pairs without synchronization or sync.Map.',
    suggestedSolution: 'Protect map access with sync.RWMutex or use sync.Map, and pass loop variables as function arguments to avoid loop variable shadowing.',
    aiExplanation: 'In Go runtime, the map implementation maintains internal hash table bucket headers. Concurrent writes mutate internal hash buckets simultaneously, violating memory invariants and intentionally triggering a non-recoverable runtime panic. A sync.RWMutex or partitioned channels ensures synchronized memory access.',
    originalCode: `package main

import (
	"sync"
)

func ProcessItemsConcurrently(items []string) map[string]int {
	results := make(map[string]int)
	var wg sync.WaitGroup

	for _, item := range items {
		wg.Add(1)
		go func() {
			defer wg.Done()
			// Fatal concurrent map writes
			results[item] = len(item)
		}()
	}

	wg.Wait()
	return results
}`,
    correctedCode: `package main

import (
	"sync"
)

func ProcessItemsConcurrently(items []string) map[string]int {
	results := make(map[string]int, len(items))
	var wg sync.WaitGroup
	var mu sync.Mutex

	for _, item := range items {
		wg.Add(1)
		// Explicitly pass item as param to prevent loop capture race
		go func(target string) {
			defer wg.Done()
			val := len(target)
			
			mu.Lock()
			results[target] = val
			mu.Unlock()
		}(item)
	}

	wg.Wait()
	return results
}`,
    changes: [
      {
        type: 'addition',
        line: 10,
        description: 'Allocated sync.Mutex for thread-safe map synchronization.'
      },
      {
        type: 'modification',
        line: 14,
        description: 'Passed target parameter to goroutine closure to prevent loop variable race.'
      },
      {
        type: 'addition',
        line: 18,
        description: 'Wrapped map assignment in mu.Lock() / mu.Unlock() boundary.'
      }
    ]
  },
  {
    id: 'dbg-8904',
    title: 'SQL Injection Vulnerability in Authentication Query',
    projectName: 'Cloud Identity Microservice',
    projectId: 'proj-3',
    language: 'JavaScript',
    errorType: 'SecurityVulnerability',
    errorCategory: 'Security',
    severity: 'critical',
    status: 'fixed',
    date: '2026-10-30',
    timestamp: '01:05 PM',
    executionTime: '290ms',
    fixAccuracy: 100.0,
    summary: 'Direct raw string interpolation of user input inside database query string.',
    location: {
      file: 'src/auth/service.js',
      line: 44,
      column: 12,
      endLine: 44,
      endColumn: 68
    },
    rootCause: 'Dynamic query built via string templates: `SELECT * FROM users WHERE email = \'${email}\'`. Allows malicious input such as "\' OR 1=1--" to bypass authentication.',
    suggestedSolution: 'Replace string concatenation with parameterized prepared statements ($1, $2).',
    aiExplanation: 'Untrusted user input interpolated directly into SQL syntax is a textbook CWE-89 SQL Injection flaw. Parameterized queries separate SQL semantics from data literals via driver-level protocol encoding.',
    originalCode: `async function findUserByCredentials(email, rawPassword) {
  // CRITICAL SECURITY FLAW: SQL Injection
  const query = \`SELECT id, email, password_hash FROM users WHERE email = '\${email}'\`;
  const result = await db.query(query);
  return result.rows[0];
}`,
    correctedCode: `async function findUserByCredentials(email, rawPassword) {
  // SECURE: Parameterized prepared query prevents SQL Injection (CWE-89)
  const query = 'SELECT id, email, password_hash, status FROM users WHERE email = $1 LIMIT 1';
  const result = await db.query(query, [email.trim().toLowerCase()]);
  return result.rows[0] || null;
}`,
    changes: [
      {
        type: 'modification',
        line: 3,
        description: 'Replaced interpolated string template with parameterized query ($1).'
      },
      {
        type: 'addition',
        line: 4,
        description: 'Sanitized email input via trim() and toLowerCase().'
      }
    ]
  },
  {
    id: 'dbg-8905',
    title: 'NullPointerException on Unboxing Wrapper Object',
    projectName: 'Banking Gateway Core',
    projectId: 'proj-5',
    language: 'Java',
    errorType: 'NullPointerException',
    errorCategory: 'Runtime',
    severity: 'high',
    status: 'fixed',
    date: '2026-10-29',
    timestamp: '09:20 AM',
    executionTime: '195ms',
    fixAccuracy: 99.1,
    summary: 'Implicit unboxing of null Double wrapper causes immediate crash.',
    location: {
      file: 'PaymentProcessor.java',
      line: 18,
      column: 13,
      endLine: 18,
      endColumn: 35
    },
    rootCause: 'Variable accountBalance was initialized as null or not populated before comparison with primitive double amount.',
    suggestedSolution: 'Check accountBalance for null and use BigDecimal for financial arithmetic.',
    aiExplanation: 'In JVM bytecode, comparison between Double wrapper and primitive double invokes doubleValue(). If accountBalance reference is null, it throws java.lang.NullPointerException at invocation.',
    originalCode: `public class PaymentProcessor {
    private Double accountBalance;

    public boolean processTransaction(Double amount) {
        // BUG: NullPointerException if accountBalance is null
        if (accountBalance >= amount) {
            accountBalance -= amount;
            return true;
        }
        return false;
    }
}`,
    correctedCode: `import java.math.BigDecimal;
import java.util.Objects;

public class PaymentProcessor {
    private BigDecimal accountBalance = BigDecimal.ZERO;

    public synchronized boolean processTransaction(BigDecimal amount) {
        if (amount == null || amount.compareTo(BigDecimal.ZERO) <= 0) {
            throw new IllegalArgumentException("Transaction amount must be positive");
        }
        
        Objects.requireNonNull(accountBalance, "Account balance cannot be null");

        if (accountBalance.compareTo(amount) >= 0) {
            accountBalance = accountBalance.subtract(amount);
            return true;
        }
        return false;
    }
}`,
    changes: [
      {
        type: 'modification',
        line: 5,
        description: 'Migrated from Double to BigDecimal with ZERO initialization.'
      },
      {
        type: 'addition',
        line: 8,
        description: 'Added positive amount validation and NullPointerException safeguard.'
      }
    ]
  },
  {
    id: 'dbg-8906',
    title: 'Dangling Stack Pointer in Memory Allocation Function',
    projectName: 'Embedded Sensor Telemetry',
    projectId: 'proj-6',
    language: 'C++',
    errorType: 'MemorySafetyError',
    errorCategory: 'Security',
    severity: 'critical',
    status: 'investigating',
    date: '2026-10-28',
    timestamp: '03:45 PM',
    executionTime: '150ms',
    fixAccuracy: 97.5,
    summary: 'Returning memory address of stack-allocated local array leads to undefined behavior / segfault.',
    location: {
      file: 'sensors/reader.cpp',
      line: 8,
      column: 12,
      endLine: 8,
      endColumn: 29
    },
    rootCause: 'localArray is allocated on the function stack frame. When createDanglingPointer() returns, the stack frame is invalidated, leaving the returned pointer pointing to unmapped or reused memory.',
    suggestedSolution: 'Return std::vector<int> or std::unique_ptr<int[]> or pass an output buffer.',
    aiExplanation: 'Lifetime analysis in modern C++ requires explicit ownership semantics. Returning raw pointers to automatic storage duration objects causes catastrophic undefined behavior upon dereference.',
    originalCode: `int* createDanglingPointer() {
    int localArray[10] = {1, 2, 3, 4, 5};
    // CRITICAL: Address of local stack object returned
    return &localArray[0];
}`,
    correctedCode: `#include <vector>

std::vector<int> createSafeArray() {
    // SAFE: std::vector manages heap allocation with RAII move semantics
    return {1, 2, 3, 4, 5};
}`,
    changes: [
      {
        type: 'modification',
        line: 3,
        description: 'Replaced raw pointer return with std::vector value return leveraging C++11 move semantics.'
      }
    ]
  }
];
