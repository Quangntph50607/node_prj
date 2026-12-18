import { log } from "../utils";

log("--- 1. typeof ---");

function format(value: string | number):string {
    if (typeof value === "string") {
        return value.toUpperCase();
    } 
    return value.toFixed(2);
}

console.log(format("hello"));
console.log(format(3.14159));

// -----------------------------------
log("--- 2. null / undefined ---");
function getLength(s: string | undefined): number {
    if (s === undefined) {
        return 0;
    }
    return s.length;
}

console.log(getLength("abc"));
console.log(getLength(undefined));

const nums = [10, 20, 30];
const firstNum = nums[0];

if (firstNum !== undefined) {
    console.log("Phần tử đầu + 1 =", firstNum + 1);
}

console.log("Hoặc dùng ?? :", (firstNum ?? 0) + 1);

type User = {
    name: string;
    address?: {
        city: string;
    };
};

const u1: User = { name: "Alice", address: { city: "New York" } };
const u2: User = { name: "Bob" };

console.log("u1 city:", u1.address?.city);
console.log("u2 city:", u2.address?.city);
console.log("u2 city:", u2.address?.city ?? "Không có thông tin");

// -----------------------------------
log("--- 3. truthy / falsy ---");
function greet(name?: string) {
    if (!name) {
        return "Xin chào, khách!";
    }
    return `Xin chào, ${name}!`;
}

console.log(greet("An"));
console.log(greet());
console.log(greet(""));

// -----------------------------------
log("--- 4. in ---");

type Admin = { name: string; permissions: string[] };
type Customer = { name: string; orders: number };

function describe(person: Admin | Customer): string {
    if ("permissions" in person) {
        return `Admin ${person.name} có quyền: ${person.permissions.join(", ")}`;
    }
    return `Customer ${person.name} là khách hàng, có ${person.orders} đơn hàng`;
}

console.log(describe({ name: "An", permissions: ["read", "write"] }));
console.log(describe({ name: "Bình", orders: 5 }));

// -----------------------------------
log("--- 5. Discriminated union ---");
type Result =
  | { ok: true; data: string }
  | { ok: false; error: string };

function handle(r: Result) {
  if (r.ok) {
    console.log("Dữ liệu:", r.data);
  } else {
    console.log("Lỗi:", r.error);
  }
}

handle({ ok: true, data: "Lấy task thành công" });
handle({ ok: false, error: "Không tìm thấy task" });

type Event =
  | { type: "created"; taskId: number }
  | { type: "renamed"; taskId: number; newTitle: string }
  | { type: "deleted"; taskId: number };

function handleEvent(e: Event): string {
    switch (e.type) {
        case "created":
            return `Tạo task #${e.taskId}`;
        case "renamed":
            return `Đổi tên task #${e.taskId} thành ${e.newTitle}`;
        case "deleted":
            return `Xóa task #${e.taskId}`;
    }
}

console.log(handleEvent({ type: "created", taskId: 1 }));
console.log(handleEvent({ type: "renamed", taskId: 2, newTitle: "Học TypeScript" }));
console.log(handleEvent({ type: "deleted", taskId: 3 }));

// -----------------------------------
log("--- 6. unknown ---");

const raw: unknown = JSON.parse('{"name":"An","age":20}');

if (typeof raw === "object" && raw !== null && "name" in raw) {
  console.log("Tên:", raw.name);
}
