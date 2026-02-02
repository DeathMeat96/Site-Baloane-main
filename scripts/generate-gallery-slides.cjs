const fs = require("fs");
const path = require("path");
const { imageSize } = require("image-size");

const galleryDir = path.join(process.cwd(), "public/images/Gallery");
const outFile = path.join(
  process.cwd(),
  "app/components/gallery/slides.ts" // <-- adjust if needed
);

const files = fs
  .readdirSync(galleryDir)
  .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
  .sort((a, b) => Number(a.split(".")[0]) - Number(b.split(".")[0]));

const slides = files.map((file) => {
  const fullPath = path.join(galleryDir, file);

  // ✅ IMPORTANT: read bytes yourself (works around Node 24 + image-size issue)
  const buffer = fs.readFileSync(fullPath);

  const { width, height } = imageSize(buffer);

  if (!width || !height) {
    throw new Error(`Could not read dimensions for ${file}`);
  }

  return {
    src: `/images/Gallery/${file}`,
    width,
    height,
  };
});

const content = `export interface Photo {
  src: string;
  width: number;
  height: number;
}

const slides: Photo[] = ${JSON.stringify(slides, null, 2)};

export default slides;
`;

fs.writeFileSync(outFile, content, "utf8");
console.log(`✅ slides.ts generated with real image sizes (${slides.length} images)`);
