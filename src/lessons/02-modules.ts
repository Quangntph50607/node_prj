// ===== IMPORT =====
import { add, subtract, multiply, divide, PI, log } from "../utils";
import { add as addNumbers } from "../utils";
import * as math from "../utils";
import type { Task } from "../types";

// ===== 1. Named import =====
log("--- 1. Named import ---");
console.log("PI:", PI);
console.log("Add:", add(5, 3));
console.log("Subtract:", subtract(5, 3));
console.log("Multiply:", multiply(5, 3));
console.log("Divide:", divide(6, 3));

// ===== 2. Đổi tên khi import =====
log("--- 2. Import với as ---");
console.log("Add Numbers:", addNumbers(10, 20));

// ===== 3. Import * as =====
log("--- 3. Import * ---");
console.log("math.multiply:", math.multiply(4, 5));

// ===== 4. Dùng kiểu Task =====
log("--- 4. Import type ---");
const tasks: Task[] = [
  { id: 1, title: "Học module", status: "done" },
  { id: 2, title: "Học narrowing", status: "doing" },
  { id: 3, title: "Học generic", status: "todo" },
];

for (const task of tasks) {
  log(`#${task.id} ${task.title} [${task.status}]`);
}