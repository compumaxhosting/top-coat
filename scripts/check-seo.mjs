import fs from "node:fs";
import path from "node:path";

const appDir = path.join(process.cwd(), "src", "app");
const violations = [];

function walk(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(fullPath) : [fullPath];
  });
}

function extractValues(metadataSource, key) {
  const pattern = new RegExp(`\\b${key}:\\s*(?:\\n\\s*)?([\"'])([^\"'\\n]+)\\1`, "g");
  return [...metadataSource.matchAll(pattern)].map((match) => match[2]);
}

function extractMetadataObject(source) {
  const startMarker = "export const metadata";
  const startIndex = source.indexOf(startMarker);
  if (startIndex < 0) return "";

  const objectStart = source.indexOf("{", startIndex);
  if (objectStart < 0) return "";

  let depth = 0;
  for (let index = objectStart; index < source.length; index += 1) {
    if (source[index] === "{") depth += 1;
    if (source[index] === "}") {
      depth -= 1;
      if (depth === 0) return source.slice(objectStart, index + 1);
    }
  }

  return "";
}

for (const file of walk(appDir).filter((file) => file.endsWith(".tsx"))) {
  const source = fs.readFileSync(file, "utf8");
  const relativeFile = path.relative(process.cwd(), file);
  const metadataSource = extractMetadataObject(source);

  for (const title of extractValues(metadataSource, "title")) {
    if (title.length > 60) {
      violations.push(`${relativeFile}: title is ${title.length} characters (limit: 60)`);
    }
  }

  for (const description of extractValues(metadataSource, "description")) {
    if (description.length > 160) {
      violations.push(`${relativeFile}: description is ${description.length} characters (limit: 160)`);
    }
  }
}

const blogSource = fs.readFileSync(path.join(process.cwd(), "src", "Config", "blog.ts"), "utf8");
const blogSlugs = [...blogSource.matchAll(/slug:\s*[\"']([^\"']+)[\"']/g)].map((match) => match[1]);
const blogDir = path.join(appDir, "blog");
const routeSlugs = fs.readdirSync(blogDir, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);

for (const slug of blogSlugs) {
  if (!routeSlugs.includes(slug)) {
    violations.push(`src/Config/blog.ts: missing route for blog slug "${slug}"`);
  }
}

for (const slug of routeSlugs) {
  if (!blogSlugs.includes(slug)) {
    violations.push(`src/app/blog/${slug}: route is missing from src/Config/blog.ts`);
  }
}

if (violations.length > 0) {
  console.error("SEO validation failed:");
  for (const violation of violations) {
    console.error(`- ${violation}`);
  }
  process.exit(1);
}

console.log("SEO validation passed.");
