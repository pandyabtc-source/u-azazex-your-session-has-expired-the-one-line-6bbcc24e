import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

// The expired-session line, in pieces that join into one line.
// The file holds exactly the 146-character line, no trailing newline.
const first = "Your session has expired. Please log in again. Your 2,000-word ";
const second = "form is gone, your cart is empty, and the password ";
const third = "you just reset is already wrong.";
const message = first + second + third;

const folder = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim() || "/output";
mkdirSync(folder, { recursive: true });
const outFile = join(folder, "entry.txt");
writeFileSync(outFile, message, "utf8");
const check = readFileSync(outFile, "utf8");
if (check !== message) throw new Error("entry.txt mismatch");
