import { log } from "../utils";
import type { Task } from "../types";

// -----------------------------------
log("bài 1");
function toNumber(input: string | number): number {
    if (typeof input === "string") {
        const num = Number(input);
        if (Number.isNaN(num)) {
            throw new Error("Không phải số");
        }
        return num;
    }
    return input;
}

try {
    console.log(toNumber("abc"));
} catch (error) {
    if (error instanceof Error) {
        console.error(error.message);
    } else {
        console.error("Lỗi không xác định");
    }
}

console.log(toNumber(42));

// -----------------------------------
log("bài 2");
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "rect"; width: number; height: number }
  | { kind: "square"; size: number };

function area(shape: Shape): number {
    switch (shape.kind) {
        case "circle":
            return Math.PI * shape.radius ** 2;
        case "rect":
            return shape.width * shape.height;
        case "square":
            return shape.size ** 2;
        default: {
            const _exhaustiveCheck: never = shape;
            throw new Error(`Không xác định loại hình dạng: ${_exhaustiveCheck}`);
        }
    }
}

const circle: Shape = { kind: "circle", radius: 5 };
const rect: Shape = { kind: "rect", width: 4, height: 6 };
const square: Shape = { kind: "square", size: 3 };

console.log("Diện tích hình tròn:", area(circle));
console.log("Diện tích hình chữ nhật:", area(rect));
console.log("Diện tích hình vuông:", area(square));

// -----------------------------------
log("bài 3");
function getFirst(arr: number[]): number {
    const first = arr[0];

    if (first === undefined) {
        return 0;
    }

    return first;
}

const numbers = [10, 20, 30];
const firstNumber = getFirst(numbers);
console.log("Phần tử đầu tiên:", firstNumber);

const emptyArray: number[] = [];
const firstOfEmpty = getFirst(emptyArray);
console.log("Phần tử đầu tiên của mảng rỗng:", firstOfEmpty);

// -----------------------------------
log("bài 4");
const tasks: Task[] = [
    { id: 1, title: "Học TypeScript", status: "todo" },
    { id: 2, title: "Học Node.js", status: "doing" },
    { id: 3, title: "Học ElysiaJS", status: "done" }
];

function findTaskTitle(tasks: Task[], id: number): string {
    const task = tasks.find(t => t.id === id);
    if (task) {
        return task.title;
    }
    return "Không tìm thấy";
}

function findTaskTitleV2(tasks: Task[], id: number): string {
    const task = tasks.find(t => t.id === id);
    return task?.title ?? `Không tìm thấy`;
}


const taskTitle = findTaskTitle(tasks, 2);
console.log(taskTitle);

const taskTitleV2 = findTaskTitleV2(tasks, 1);
console.log(taskTitleV2);