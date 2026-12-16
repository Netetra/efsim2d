import { writeFileSync } from "node:fs";
import { z } from "zod";
import { ParamSchema } from "../src/schema";

const jsonSchema = z.toJSONSchema(ParamSchema, {
  target: "draft-7",
});

writeFileSync(
  "./assets/schema.json",
  JSON.stringify({ $id: "Param", title: "Param", ...jsonSchema }, null, 2) + "\n"
);
