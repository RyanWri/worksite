import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

export function validate(schema, data, path = "$") {
  const types = Array.isArray(schema.type) ? schema.type : [schema.type];

  if (schema.enum) {
    return schema.enum.includes(data)
      ? []
      : [`${path}: "${data}" is not one of ${JSON.stringify(schema.enum)}`];
  }

  if (types.includes("array")) {
    if (!Array.isArray(data)) {
      return [`${path}: expected array, got ${typeof data}`];
    }
    return data.flatMap((item, i) =>
      validate(schema.items, item, `${path}[${i}]`),
    );
  }

  if (types.includes("object")) {
    if (typeof data !== "object" || data === null || Array.isArray(data)) {
      return [`${path}: expected object, got ${typeof data}`];
    }
    const errors = [];
    for (const key of schema.required ?? []) {
      if (!(key in data)) {
        errors.push(`${path}: missing required property "${key}"`);
      }
    }
    for (const key of Object.keys(data)) {
      const propSchema = schema.properties?.[key];
      if (!propSchema) {
        if (schema.additionalProperties === false) {
          errors.push(`${path}: unexpected property "${key}"`);
        }
        continue;
      }
      errors.push(...validate(propSchema, data[key], `${path}.${key}`));
    }
    return errors;
  }

  if (data === null && types.includes("null")) {
    return [];
  }

  const actual = typeof data;
  if (!types.includes(actual)) {
    return [`${path}: expected ${types.join(" or ")}, got ${actual}`];
  }
  return [];
}

function main() {
  const pairs = [
    ["src/lib/data/claims.json", "src/lib/data/schemas/claims.schema.json"],
    ["src/lib/data/clients.json", "src/lib/data/schemas/clients.schema.json"],
    ["src/lib/data/skills.json", "src/lib/data/schemas/skills.schema.json"],
    [
      "src/lib/data/recommendations.json",
      "src/lib/data/schemas/recommendations.schema.json",
    ],
    ["src/lib/data/writing.json", "src/lib/data/schemas/writing.schema.json"],
  ];

  let allErrors = [];
  for (const [dataFile, schemaFile] of pairs) {
    let data, schema;
    try {
      data = JSON.parse(readFileSync(dataFile, "utf8"));
      schema = JSON.parse(readFileSync(schemaFile, "utf8"));
    } catch (err) {
      allErrors.push(`${dataFile}: invalid JSON — ${err.message}`);
      continue;
    }
    const errors = validate(schema, data).map((e) => `${dataFile}: ${e}`);
    allErrors = allErrors.concat(errors);
  }

  if (allErrors.length > 0) {
    for (const error of allErrors) {
      console.error(error);
    }
    process.exit(1);
  }

  console.log("all data files valid");
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
