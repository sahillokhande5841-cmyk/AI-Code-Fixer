export const LANGUAGE_OPTIONS = [
  { id: 'python', label: 'Python', monacoLang: 'python', ext: 'py', fileName: 'main.py' },
  { id: 'java', label: 'Java', monacoLang: 'java', ext: 'java', fileName: 'Main.java' },
  { id: 'cpp', label: 'C++', monacoLang: 'cpp', ext: 'cpp', fileName: 'main.cpp' },
  { id: 'javascript', label: 'JavaScript', monacoLang: 'javascript', ext: 'js', fileName: 'app.js' },
  { id: 'c', label: 'C', monacoLang: 'c', ext: 'c', fileName: 'main.c' },
];

export const SAMPLE_CODE_BY_LANGUAGE = {
  python: `def calculate_average(numbers):
    total = 0
    for n in numbers
        total += n
    return total / len(numbers)

print(calculate_average([]))`,

  java: `public class Main {
    public static void main(String[] args) {
        String name = null;
        System.out.println(name.length());
        int[] nums = {1, 2, 3};
        System.out.println(nums[3]);
    }
}`,

  cpp: `#include <iostream>
using namespace std;

int main() {
    int* ptr = nullptr;
    cout << *ptr << endl;
    int arr[3] = {10, 20, 30};
    cout << arr[3] << endl
    return 0;
}`,

  javascript: `function getUserDiscount(user) {
  if (user.isPremium = true) {
    return user.cartTotal * 0.2;
  }
  return 0;
}

console.log(getUserDiscount(null));`,

  c: `#include <stdio.h>

int main() {
    int a = 10, b = 0;
    int result = a / b;
    printf("Result: %d\\n", result)
    return 0;
}`,
};

const MOCK_FIX_TEMPLATES = {
  python: {
    fixedCode: `def calculate_average(numbers):
    if not numbers:
        return 0
    total = 0
    for n in numbers:
        total += n
    return total / len(numbers)

print(calculate_average([]))`,
    issues: [
      {
        id: 'py-1',
        line: 3,
        severity: 'error',
        title: 'SyntaxError: Missing colon after for-loop header',
        explanation:
          'In Python, compound statements such as for loops must end with a colon (:) before the indented block.',
      },
      {
        id: 'py-2',
        line: 5,
        severity: 'warning',
        title: 'ZeroDivisionError: Empty list passed to len(numbers)',
        explanation:
          'Calling calculate_average([]) divides by len([]) which is 0. Adding an early guard `if not numbers: return 0` prevents runtime crashes.',
      },
    ],
  },

  java: {
    fixedCode: `public class Main {
    public static void main(String[] args) {
        String name = "AI Code Fixer";
        if (name != null) {
            System.out.println(name.length());
        }
        int[] nums = {1, 2, 3};
        if (nums.length > 2) {
            System.out.println(nums[2]);
        }
    }
}`,
    issues: [
      {
        id: 'java-1',
        line: 4,
        severity: 'error',
        title: 'NullPointerException: Calling .length() on null String',
        explanation:
          'The variable `name` is initialized to `null`. Calling `name.length()` throws a NullPointerException at runtime. Initialize a valid value and add a null check.',
      },
      {
        id: 'java-2',
        line: 6,
        severity: 'error',
        title: 'ArrayIndexOutOfBoundsException: Index 3 out of bounds for length 3',
        explanation:
          'Java arrays are 0-indexed, so valid indices for a 3-element array are 0, 1, and 2. Accessing `nums[3]` exceeds the array bounds.',
      },
    ],
  },

  cpp: {
    fixedCode: `#include <iostream>
using namespace std;

int main() {
    int value = 42;
    int* ptr = &value;
    cout << *ptr << endl;
    int arr[3] = {10, 20, 30};
    cout << arr[2] << endl;
    return 0;
}`,
    issues: [
      {
        id: 'cpp-1',
        line: 6,
        severity: 'error',
        title: 'Segmentation Fault: Dereferencing nullptr',
        explanation:
          '`ptr` is set to `nullptr`. Dereferencing `*ptr` causes undefined behavior and crashes the program. Point `ptr` to an initialized variable.',
      },
      {
        id: 'cpp-2',
        line: 8,
        severity: 'warning',
        title: 'Out-of-Bounds Array Access & Missing Semicolon',
        explanation:
          '`arr[3]` reads past the 3-element array boundary, and the statement is missing a trailing semicolon (;).',
      },
    ],
  },

  javascript: {
    fixedCode: `function getUserDiscount(user) {
  if (!user) {
    return 0;
  }
  if (user.isPremium === true) {
    return (user.cartTotal ?? 0) * 0.2;
  }
  return 0;
}

console.log(getUserDiscount(null));`,
    issues: [
      {
        id: 'js-1',
        line: 2,
        severity: 'error',
        title: 'TypeError: Cannot read properties of null (reading isPremium)',
        explanation:
          '`getUserDiscount(null)` passes `null` as `user`. Guard with `if (!user) return 0;` before accessing properties.',
      },
      {
        id: 'js-2',
        line: 2,
        severity: 'warning',
        title: 'Logic Bug: Assignment (=) used instead of strict equality (===)',
        explanation:
          '`user.isPremium = true` mutates the property and always evaluates truthy. Use strict equality `===` for comparisons.',
      },
    ],
  },

  c: {
    fixedCode: `#include <stdio.h>

int main() {
    int a = 10, b = 2;
    if (b == 0) {
        printf("Error: Division by zero\\n");
        return 1;
    }
    int result = a / b;
    printf("Result: %d\\n", result);
    return 0;
}`,
    issues: [
      {
        id: 'c-1',
        line: 5,
        severity: 'error',
        title: 'Undefined Behavior: Integer division by zero (a / b)',
        explanation:
          'Variable `b` is 0 when computing `a / b`, which causes a floating-point exception (SIGFPE) at runtime. Validate `b != 0` before dividing.',
      },
      {
        id: 'c-2',
        line: 6,
        severity: 'error',
        title: 'Syntax Error: Expected ";" before "return"',
        explanation:
          'The `printf(...)` statement is missing a terminating semicolon (;).',
      },
    ],
  },
};

function analyzeCustomCode(sourceCode, language) {
  const normalizedSource = sourceCode.replace(/\r\n?/g, '\n');
  const lines = normalizedSource.split('\n');
  const fixedLines = [...lines];
  const issues = [];

  lines.forEach((rawLine, index) => {
    const lineNum = index + 1;
    const trimmed = rawLine.trim();

    if (
      language === 'python' &&
      /^(def|for|if|elif|else|while|class)\b/.test(trimmed) &&
      !trimmed.endsWith(':') &&
      !trimmed.startsWith('#')
    ) {
      fixedLines[index] = `${rawLine.replace(/\s+$/, '')}:`;
      issues.push({
        id: `custom-py-${lineNum}`,
        line: lineNum,
        severity: 'error',
        title: 'SyntaxError: Missing colon (:) at end of block header',
        explanation: `Line ${lineNum} starts a Python block statement without a trailing colon.`,
      });
    }

    if (
      (language === 'javascript' || language === 'java' || language === 'c' || language === 'cpp') &&
      /\bif\s*\([^)]*[^=!<>]=[^=][^)]*\)/.test(trimmed)
    ) {
      const op = language === 'javascript' ? '===' : '==';
      fixedLines[index] = rawLine.replace(
        /(\bif\s*\([^)]*[^=!<>])=([^=][^)]*\))/,
        `$1${op}$2`
      );
      issues.push({
        id: `custom-eq-${lineNum}`,
        line: lineNum,
        severity: 'warning',
        title: 'Possible assignment inside conditional expression',
        explanation: `Line ${lineNum} appears to use '=' instead of equality comparison inside an if-condition.`,
      });
    }

    if (/TODO|FIXME|BUG/i.test(trimmed)) {
      issues.push({
        id: `custom-todo-${lineNum}`,
        line: lineNum,
        severity: 'info',
        title: 'Unresolved developer marker detected',
        explanation: `Line ${lineNum} contains a TODO/FIXME/BUG comment that should be resolved before release.`,
      });
    }
  });

  if (issues.length === 0) {
    issues.push({
      id: `custom-clean-1`,
      line: 1,
      severity: 'info',
      title: 'No critical syntax errors detected (Formatting verified)',
      explanation:
        'Simulated static scan found no blocking syntax defects. Trailing whitespace was normalized for readability.',
    });
  }

  return {
    fixedCode: fixedLines.map((l) => l.replace(/\s+$/, '')).join('\n'),
    issues,
  };
}

/**
 * Simulates an AI code-fixing request without any backend or external API call.
 * @param {string} sourceCode
 * @param {string} language
 * @param {string} errorContext
 */
export async function fixCode(sourceCode, language = 'python', errorContext = '') {
  if (!sourceCode || !sourceCode.trim()) {
    throw new Error('Source code cannot be empty.');
  }

  // Simulate realistic processing delay
  await new Promise((resolve) => setTimeout(resolve, 900));

  const template = MOCK_FIX_TEMPLATES[language];
  const sample = SAMPLE_CODE_BY_LANGUAGE[language];

  let fixedCode;
  let issues;

  if (template && sample && sourceCode.trim() === sample.trim()) {
    fixedCode = template.fixedCode;
    issues = [...template.issues];
  } else {
    const customResult = analyzeCustomCode(sourceCode, language);
    fixedCode = customResult.fixedCode;
    issues = [...customResult.issues];
  }

  if (errorContext && errorContext.trim()) {
    issues = [
      ...issues,
      {
        id: `ctx-${Date.now()}`,
        line: 1,
        severity: 'info',
        title: 'Reviewed provided error context',
        explanation: `Simulated analyzer factored in your note: "${errorContext.trim().slice(0, 120)}${errorContext.trim().length > 120 ? '...' : ''}"`,
      },
    ];
  }

  return {
    id: `session-${Date.now()}`,
    language,
    originalCode: sourceCode,
    fixedCode,
    issues,
    issueCount: issues.length,
    errorContext: errorContext?.trim() || '',
    createdAt: new Date().toISOString(),
  };
}
