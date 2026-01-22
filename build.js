const fs = require("fs/promises");
const path = require("path");

const rootDir = __dirname;
const distDir = path.join(rootDir, "dist");

const ignoreNames = new Set([
  "dist",
  "node_modules",
  ".git",
  ".github",
  ".vscode",
  "package.json",
  "package-lock.json",
  "pnpm-lock.yaml",
  "yarn.lock",
  "amplify.yml",
  "build.js",
  "README.md",
]);

function shouldIgnore(name) {
  if (ignoreNames.has(name)) {
    return true;
  }
  if (name.startsWith(".") && name !== ".well-known") {
    return true;
  }
  return false;
}

async function copyDir(src, dest) {
  await fs.mkdir(dest, { recursive: true });
  const entries = await fs.readdir(src, { withFileTypes: true });

  for (const entry of entries) {
    if (shouldIgnore(entry.name)) {
      continue;
    }

    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      await copyDir(srcPath, destPath);
    } else if (entry.isFile()) {
      await fs.copyFile(srcPath, destPath);
    }
  }
}

async function build() {
  await fs.rm(distDir, { recursive: true, force: true });
  await fs.mkdir(distDir, { recursive: true });
  await copyDir(rootDir, distDir);
  console.log("Build complete.");
}

build().catch((error) => {
  console.error("Build failed:", error);
  process.exit(1);
});
