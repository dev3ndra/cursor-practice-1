import { greet } from "./lib.js";

const name = process.argv[2] ?? "Codex";
console.log(greet(name));
