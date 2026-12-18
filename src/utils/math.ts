export const PI = 3.14;

export function add(a: number, b: number): number {
  return a + b;
}

export const subtract = (a: number, b: number): number => a - b;

export const multiply = (a: number, b: number): number => a * b;

export const divide = (a: number, b: number): number => {
  if (b === 0) {
    throw new Error("Không thể chia cho 0");
  }
  return a / b;
};