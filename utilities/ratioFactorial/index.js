let factorial = require('../factorial')
let ratio = require('../ratio')

module.exports = function ratioAndFactorial(num1, num2, num3) {
  const ratioResult = ratio(num1, num2)
  const factorialResult = factorial(num3)

  return {
    ratio: ratioResult,
    factorial: factorialResult,
  }
}
