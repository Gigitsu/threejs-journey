#!/usr/bin/env node

const fs = require("fs");
const path = require("path");
const https = require("https");
const { execSync } = require("child_process");
const AdmZip = require("adm-zip");

const projectName = process.argv[2];
const zipUrl = process.argv[3];

if (!projectName || !zipUrl) {
  console.error("❌ Usage: npm run setup <projectName> <zipUrl>");
  process.exit(1);
}

const zipPath = path.join(__dirname, "download.zip");

// -------- Download ZIP ----------
function downloadZip(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, (response) => {
      if (response.statusCode !== 200) {
        return reject(
          new Error(`Failed to download zip: ${response.statusCode}`)
        );
      }
      response.pipe(file);
      file.on("finish", () => file.close(resolve));
    }).on("error", reject);
  });
}

// -------- Extract ZIP ----------
function extractZip(source, targetDir) {
  const zip = new AdmZip(source);
  zip.extractAllTo(targetDir, true);
}

// -------- Generate package.json ----------
function generatePackageJson(projectName) {
  const templatePath = path.join(process.cwd(), "package.template.json");
  const outputPath = path.join(process.cwd(), "package.json");

  if (!fs.existsSync(templatePath)) {
    console.error("❌ package.template.json not found");
    process.exit(1);
  }

  const template = JSON.parse(fs.readFileSync(templatePath, "utf-8"));
  template.name = projectName;

  fs.writeFileSync(outputPath, JSON.stringify(template, null, 2));

  console.log("✅ Generated package.json");
}

// -------- Main flow ----------
(async () => {
  try {
    console.log(`⬇️ Downloading zip from ${zipUrl} ...`);
    await downloadZip(zipUrl, zipPath);

    console.log("📦 Extracting zip...");
    extractZip(zipPath, process.cwd());

    console.log("📝 Creating package.json...");
    generatePackageJson(projectName);

    fs.unlinkSync(zipPath); // cleanup
    console.log("🎉 Setup complete.");
  } catch (err) {
    console.error("❌ Error:", err);
    process.exit(1);
  }
})();
