import { readFileSync } from "node:fs";

const load = (locale) =>
  JSON.parse(readFileSync(new URL(`../messages/${locale}.json`, import.meta.url), "utf8"));

const isObject = (value) => typeof value === "object" && value !== null;

function compare(fr, en, path = "") {
  if (!isObject(fr) || !isObject(en)) {
    return isObject(fr) === isObject(en) ? [] : [`${path}: different types`];
  }
  return [...new Set([...Object.keys(fr), ...Object.keys(en)])].flatMap((key) => {
    const child = path ? `${path}.${key}` : key;
    if (!(key in fr)) return [`${child}: missing in fr`];
    if (!(key in en)) return [`${child}: missing in en`];
    return compare(fr[key], en[key], child);
  });
}

const errors = compare(load("fr"), load("en"));
for (const error of errors) {
  console.error(error);
}
console.log(errors.length ? `${errors.length} i18n error(s)` : "fr and en messages are in sync");
process.exitCode = errors.length ? 1 : 0;
