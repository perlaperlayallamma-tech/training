
interface Calculator {
  add(a: number, b: number): number;
  multiply(a: number, b: number): number;
}

const calculator: Calculator = {
  add(a, b) {
    return a + b;
  },
  multiply(a, b) {
    return a * b;
  }
};

console.log("Addition:", calculator.add(10, 5));
console.log("Multiplication:", calculator.multiply(10, 5));
