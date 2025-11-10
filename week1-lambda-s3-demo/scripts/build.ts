import { build } from "esbuild";
import { execSync } from "child_process";
import { mkdirSync } from "fs";
import { join } from "path";

const lambdaDir = "lambda";
const outDir = "dist";

async function main() {
  mkdirSync(outDir, { recursive: true });

  await build({
    entryPoints: [join(lambdaDir, "src/handler.ts")],
    bundle: true,
    platform: "node",
    target: "node20",
    outfile: join(outDir, "index.js"),
  });

  execSync(`cd ${outDir} && zip -r ../dist/uploader.zip index.js`, {
    stdio: "inherit",
  });
  console.log("✅ Lambda zipped");
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
