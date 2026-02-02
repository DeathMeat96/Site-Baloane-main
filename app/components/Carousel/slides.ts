// In your slides.js or slides.ts file
const breakpoints = [3840, 1920, 1080, 640, 384, 256, 128];

function assetLink(asset: string | number | boolean, width: number) {
  return `/_next/image?url=${encodeURIComponent(asset)}&w=${width}&q=75`;
}

export const slides = [
  { asset: "/images/Carousel/carousel_image_1.jpeg", width: 1920, height: 1080 },
  { asset: "/images/Carousel/carousel_image_2.jpeg", width: 1920, height: 1080 },
  { asset: "/images/Carousel/carousel_image_3.jpeg", width: 1920, height: 1080 },
  { asset: "/images/Carousel/carousel_image_5.jpeg", width: 1920, height: 1080 },
  { asset: "/images/Carousel/carousel_image_6.jpeg", width: 1920, height: 1080 },
  { asset: "/images/Carousel/carousel_image_7.jpeg", width: 1920, height: 1080 },
  { asset: "/images/Carousel/carousel_image_8.jpeg", width: 1920, height: 1080 },
  { asset: "/images/Carousel/carousel_image_9.jpeg", width: 1920, height: 1080 },
  { asset: "/images/Carousel/carousel_image_10.jpeg", width: 1920, height: 1080 },
  { asset: "/images/Carousel/carousel_image_11.jpeg", width: 1920, height: 1080 },
  { asset: "/images/Carousel/carousel_image_12.jpeg", width: 1920, height: 1080 },
].map(({ asset, width, height }) => ({
  src: assetLink(asset, width),  // Default image
  width,
  height,
  srcSet: breakpoints.map((breakpoint) => ({
    src: assetLink(asset, breakpoint),
    width: breakpoint,
    height: Math.round((height / width) * breakpoint),
  })),
}));

export default slides;
