import { log } from "../utils";
import type { Task } from "../types";

log("--- 1. Hàm generic ---");

function first<T>(arr: T[]): T | undefined {
  return arr[0];
}

const n = first([1, 2, 3]);
const s = first(["a", "b"]);
const b = first<boolean>([true]);

console.log(n, s, b);

// ------------------------------
log("--- 2. Nhiều biến kiểu ---");

function makePair<A, B>(a: A, b: B): [A, B] {
  return [a, b];
}

const pair = makePair("tuổi", 20);
console.log(pair);

const [label, value] = pair;
console.log(label, value);

// ------------------------------
log("--- 3. Generic interface ---");

interface ApiResponse<T> {
  success: boolean;
  data: T;
}

const r1: ApiResponse<string> = { success: true, data: "ok" };
const r2: ApiResponse<Task> = {
  success: true,
  data: { id: 1, title: "Học generic", status: "doing" },
};
const r3: ApiResponse<Task[]> = { success: true, data: [] };

console.log(r1, r2, r3);


// ------------------------------
log("--- 4. extends ---");

interface Paginated<T> {
  items: T[];
  total: number;       // tổng số phần tử
  page: number;        // trang hiện tại
  limit: number;       // số phần tử mỗi trang
  totalPages: number;  // tổng số trang
}

function findById<T extends { id: number }>(items: T[], id: number): T | undefined {
  return items.find((item) => item.id === id);
}

const tasks: Task[] = [
  { id: 1, title: "Học TS", status: "done" },
  { id: 2, title: "Học Node", status: "doing" },
];
const users = [
  { id: 1, name: "An" },
  { id: 2, name: "Bình" },
];

console.log(findById(tasks, 2));
console.log(findById(users, 1)); 

//------------------------------
log("--- 5. keyof ---");

type TaskKeys = keyof Task;   // "id" | "title" | "status"

function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const task: Task = { id: 1, title: "Học keyof", status: "todo" };

const t1 = getProp(task, "title");    // kiểu là string
const t2 = getProp(task, "id");       // kiểu là number
const t3 = getProp(task, "status");   // kiểu là TaskStatus
// getProp(task, "email");            Task không có "email"

console.log(t1, t2, t3);