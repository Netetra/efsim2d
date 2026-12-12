import { Param, simulator } from "../lib/simulator.ts";
import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));

async function load_json_as<T>(file_path: string): Promise<T> {
  const text = await readFile(file_path, "utf-8");
  return JSON.parse(text) as T;
}

const input_path = resolve(__dirname, "./input.json");
const param = await load_json_as<Param>(input_path);

const output = simulator(param);

console.log(JSON.stringify(output, null));
