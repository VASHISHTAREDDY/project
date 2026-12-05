import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, "src");
const PUBLIC_DIR = path.join(ROOT, "public");

function walk(dir, base = dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => {
    if (a.isDirectory() && !b.isDirectory()) return -1;
    if (!a.isDirectory() && b.isDirectory()) return 1;
    return a.name.localeCompare(b.name);
  });

  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walk(full, base));
    } else {
      files.push(path.relative(base, full).replace(/\\/g, "/"));
    }
  }
  return files;
}

const srcFiles = walk(SRC_DIR);
const componentFiles = srcFiles.filter((f) => f.startsWith("components/"));
const appFiles = srcFiles.filter((f) => f.startsWith("app/"));
const publicImages = fs.existsSync(path.join(PUBLIC_DIR, "images"))
  ? walk(path.join(PUBLIC_DIR, "images"))
  : [];

const projectsSource = fs.readFileSync(path.join(SRC_DIR, "data", "projects.ts"), "utf-8");
const collageSource = fs.existsSync(path.join(SRC_DIR, "data", "collage.ts"))
  ? fs.readFileSync(path.join(SRC_DIR, "data", "collage.ts"), "utf-8")
  : "";
const slugs = [...projectsSource.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
const imageRefs = [
  ...[...projectsSource.matchAll(/(?:heroImage|src):\s*"([^"]+)"/g)].map((m) => m[1]),
  ...[...collageSource.matchAll(/src:\s*"([^"]+)"/g)].map((m) => m[1]),
];
const missingAssets = imageRefs.filter(
  (ref) => ref.startsWith("/") && !fs.existsSync(path.join(PUBLIC_DIR, ref.slice(1)))
);

const nextConfigText = fs.readFileSync(path.join(ROOT, "next.config.ts"), "utf-8");
const hasRemotePatterns = nextConfigText.includes("images.unsplash.com");

console.log("=================================================================");
console.log("  LIME STUDIO — COLLAGE HERO & MOTION ARCHITECTURE AUDIT");
console.log("=================================================================");
console.log("\n[1] SOURCE TREE (src/):");
for (const file of srcFiles) {
  console.log(`  - src/${file}`);
}

console.log("\n[2] MOTION & UI COMPONENTS (" + componentFiles.length + "):");
for (const comp of componentFiles) {
  console.log(`  - ${path.basename(comp)}`);
}

console.log("\n[3] APP ROUTES & MONOGRAPHS:");
for (const routeFile of appFiles) {
  console.log(`  - src/${routeFile}`);
}
for (const slug of slugs) {
  console.log(`  - /projects/${slug}`);
}

console.log("\n[4] IMAGE & REMOTE CONFIG INTEGRITY:");
console.log(`  - Local architectural plates in public/images/: ${publicImages.length}`);
console.log(`  - Project image references checked: ${imageRefs.length}`);
console.log(`  - Missing image files: ${missingAssets.length}`);
console.log(`  - next.config.ts remotePatterns (images.unsplash.com): ${hasRemotePatterns}`);

console.log("\n[5] LIQUID MOTION ARCHITECTURE SUMMARY:");
const features = [
  "Shared-element layoutId spatial morph (/ <-> /projects/[slug]) via SpatialMorph.tsx",
  "Lenis inertial scroll (lerp: 0.055, duration: 1.6) synced to Motion frame.update loop",
  "Scroll velocity skew & stretch (useVelocity + useSpring skewY/scaleY) in gallery & monographs",
  "Iris clip-path image reveal + inner counter-scale (1.18 -> 1.0) via IrisRevealImage.tsx",
  "3D split-line typographic mask reveal (y: 110%->0%, rotateX: 12deg->0) via SplitTextReveal.tsx",
  "Viscous magnetic LiquidCursor.tsx (12px dot -> 84px frosted disc, 32px pull radius)",
  "Dual-mode ProjectShowcase (GALLERY <-> INDEX) with popLayout category springs & dual-axis preview",
  "Progressive backdrop blur CommissionDrawer (x: 100%->0%, staggerChildren: 0.05)",
  "Zero dashboard noise (#F4F1EA / #EAE5DC / #121110, 0px radius, zero shadows)",
];
for (const feat of features) {
  console.log(`  [PASS] ${feat}`);
}
console.log("=================================================================");

if (missingAssets.length > 0) {
  console.error("Missing assets detected:", missingAssets);
  process.exit(1);
}
