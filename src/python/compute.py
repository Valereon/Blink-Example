# Pure Python Computational Examples - No imports allowed!

def factorial(n):
    """Calculate factorial using recursion"""
    if n <= 1:
        return 1
    return n * factorial(n - 1)

def fibonacci(n):
    """Generate Fibonacci sequence up to n terms"""
    if n <= 0:
        return []
    elif n == 1:
        return [0]
    elif n == 2:
        return [0, 1]
    
    fib = [0, 1]
    for i in range(2, n):
        fib.append(fib[i-1] + fib[i-2])
    return fib

def is_prime(num):
    """Check if a number is prime"""
    if num < 2:
        return False
    for i in range(2, int(num ** 0.5) + 1):
        if num % i == 0:
            return False
    return True

def find_primes(limit):
    """Find all prime numbers up to limit using Sieve of Eratosthenes"""
    if limit < 2:
        return []
    
    sieve = [True] * (limit + 1)
    sieve[0] = sieve[1] = False
    
    for i in range(2, int(limit ** 0.5) + 1):
        if sieve[i]:
            for j in range(i * i, limit + 1, i):
                sieve[j] = False
    
    return [i for i in range(2, limit + 1) if sieve[i]]

def gcd(a, b):
    """Greatest Common Divisor using Euclidean algorithm"""
    while b:
        a, b = b, a % b
    return a

def lcm(a, b):
    """Least Common Multiple"""
    return abs(a * b) // gcd(a, b)

def bubble_sort(arr):
    """Bubble sort algorithm"""
    n = len(arr)
    for i in range(n):
        for j in range(0, n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
    return arr

def binary_search(arr, target):
    """Binary search in sorted array"""
    left, right = 0, len(arr) - 1
    
    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1

def matrix_multiply(a, b):
    """Multiply two matrices"""
    rows_a, cols_a = len(a), len(a[0])
    rows_b, cols_b = len(b), len(b[0])
    
    if cols_a != rows_b:
        return None
    
    result = [[0 for _ in range(cols_b)] for _ in range(rows_a)]
    
    for i in range(rows_a):
        for j in range(cols_b):
            for k in range(cols_a):
                result[i][j] += a[i][k] * b[k][j]
    
    return result

def power(base, exp):
    """Fast exponentiation using binary exponentiation"""
    if exp == 0:
        return 1
    if exp < 0:
        return 1 / power(base, -exp)
    
    result = 1
    while exp > 0:
        if exp % 2 == 1:
            result *= base
        base *= base
        exp //= 2
    return result

def sqrt_newton(n, precision=0.000001):
    """Square root using Newton's method"""
    if n < 0:
        return None
    if n == 0:
        return 0
    
    x = n
    while True:
        root = 0.5 * (x + n / x)
        if abs(root - x) < precision:
            return root
        x = root

def collatz_sequence(n):
    """Generate Collatz sequence"""
    sequence = [n]
    while n != 1:
        if n % 2 == 0:
            n = n // 2
        else:
            n = 3 * n + 1
        sequence.append(n)
    return sequence

def digit_sum(n):
    """Sum of digits in a number"""
    total = 0
    n = abs(n)
    while n > 0:
        total += n % 10
        n //= 10
    return total

def reverse_number(n):
    """Reverse the digits of a number"""
    sign = -1 if n < 0 else 1
    n = abs(n)
    reversed_num = 0
    while n > 0:
        reversed_num = reversed_num * 10 + n % 10
        n //= 10
    return sign * reversed_num

def permutations(arr):
    """Generate all permutations of an array"""
    if len(arr) <= 1:
        return [arr]
    
    result = []
    for i in range(len(arr)):
        element = arr[i]
        remaining = arr[:i] + arr[i+1:]
        for perm in permutations(remaining):
            result.append([element] + perm)
    return result

def combinations(arr, r):
    """Generate combinations of r elements from array"""
    if r == 0:
        return [[]]
    if r > len(arr):
        return []
    
    result = []
    for i in range(len(arr)):
        element = arr[i]
        remaining = arr[i+1:]
        for combo in combinations(remaining, r-1):
            result.append([element] + combo)
    return result

def main():
    """Demonstrate computational functions"""
    print("=== PURE PYTHON COMPUTATIONAL EXAMPLES ===\n")
    
    # Factorial
    print(f"Factorial of 5: {factorial(5)}")
    
    # Fibonacci
    print(f"First 10 Fibonacci numbers: {fibonacci(10)}")
    
    # Prime numbers
    print(f"Prime numbers up to 30: {find_primes(30)}")
    
    # GCD and LCM
    print(f"GCD of 48 and 18: {gcd(48, 18)}")
    print(f"LCM of 48 and 18: {lcm(48, 18)}")
    
    # Sorting
    test_array = [64, 34, 25, 12, 22, 11, 90]
    print(f"Original array: {test_array}")
    print(f"Bubble sorted: {bubble_sort(test_array.copy())}")
    
    # Binary search
    sorted_arr = [1, 3, 5, 7, 9, 11, 13, 15]
    target = 7
    print(f"Binary search for {target} in {sorted_arr}: index {binary_search(sorted_arr, target)}")
    
    # Matrix multiplication
    matrix_a = [[1, 2], [3, 4]]
    matrix_b = [[5, 6], [7, 8]]
    print(f"Matrix A: {matrix_a}")
    print(f"Matrix B: {matrix_b}")
    print(f"A × B: {matrix_multiply(matrix_a, matrix_b)}")
    
    # Fast exponentiation
    print(f"2^10 = {power(2, 10)}")
    
    # Square root
    print(f"Square root of 25: {sqrt_newton(25)}")
    
    # Collatz sequence
    print(f"Collatz sequence for 7: {collatz_sequence(7)}")
    
    # Number operations
    print(f"Sum of digits in 12345: {digit_sum(12345)}")
    print(f"Reverse of 12345: {reverse_number(12345)}")
    
    # Combinatorics
    test_list = [1, 2, 3]
    print(f"Permutations of {test_list}: {permutations(test_list)}")
    print(f"Combinations of 2 from {test_list}: {combinations(test_list, 2)}")

if __name__ == "__main__":
    main()