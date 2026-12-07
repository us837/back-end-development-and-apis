function isPrime(num) {
  // Prime numbers must be whole numbers greater than 1
  if (typeof num !== 'number' || !Number.isInteger(num) || num <= 1) {
    return false;
  }

  // Check for any divisors from 2 up to num - 1
  for (let i = 2; i < num; i++) {
    if (num % i === 0) {
      return false; // Found a divisor, so it's not prime
    }
  }

  // No divisors found, so it is prime
  return true;
}

// Export isPrime as a named property of module.exports
module.exports = { isPrime };
