"use client";
import * as React from "react";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { Fade } from "react-awesome-reveal";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { ChevronLeft, ChevronRight } from "lucide-react";

const sliderImageUrl = Array.from({ length: 12 }, (_, i) => ({
  url: `${process.env.NEXT_PUBLIC_BASE_URL || ""}/images/Carousel/carousel_image_${
    i + 1
  }.jpeg`,
}));

const responsive = {
  desktop: { breakpoint: { max: 3000, min: 1024 }, items: 4, slidesToSlide: 2 },
  tablet: { breakpoint: { max: 1024, min: 768 }, items: 3, slidesToSlide: 2 },
  mobile: { breakpoint: { max: 767, min: 0 }, items: 2, slidesToSlide: 1 },
};

// Custom arrows (no border/blue outline; subtle pink focus ring)
const ArrowLeft = ({ onClick }: { onClick?: () => void }) => (
  <button
    type="button"
    aria-label="Previous"
    onClick={onClick}
    className="
      absolute left-3 top-1/2 -translate-y-1/2 z-20
      rounded-full p-3
      bg-white/55 hover:bg-white/75
      shadow-lg backdrop-blur
      transition
      outline-none
      focus-visible:ring-2 focus-visible:ring-pink-300/70
    "
  >
    <ChevronLeft className="h-5 w-5 text-gray-700" />
  </button>
);

const ArrowRight = ({ onClick }: { onClick?: () => void }) => (
  <button
    type="button"
    aria-label="Next"
    onClick={onClick}
    className="
      absolute right-3 top-1/2 -translate-y-1/2 z-20
      rounded-full p-3
      bg-white/55 hover:bg-white/75
      shadow-lg backdrop-blur
      transition
      outline-none
      focus-visible:ring-2 focus-visible:ring-pink-300/70
    "
  >
    <ChevronRight className="h-5 w-5 text-gray-700" />
  </button>
);

// Custom dots
const CustomDot = ({
  onClick,
  active,
}: {
  onClick?: () => void;
  active?: boolean;
}) => (
  <button
    type="button"
    aria-label="Go to slide"
    onClick={onClick}
    className={[
      "mx-1 h-2.5 rounded-full transition-all outline-none",
      "focus-visible:ring-2 focus-visible:ring-pink-300/70 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent",
      active ? "w-8 bg-pink-400/80" : "w-2.5 bg-pink-200/80 hover:bg-pink-300/80",
    ].join(" ")}
  />
);

const Slider = () => {
  const [isDragging, setIsDragging] = React.useState(false);
  const [startX, setStartX] = React.useState(0);
  const [startY, setStartY] = React.useState(0);

  const [lightboxOpen, setLightboxOpen] = React.useState(false);
  const [currentImageIndex, setCurrentImageIndex] = React.useState(0);

  const [isMounted, setIsMounted] = React.useState(false);
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    setIsMounted(true);
    const onResize = () => setIsMobile(window.innerWidth <= 767);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    setStartX(e.clientX);
    setStartY(e.clientY);
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (Math.abs(e.clientX - startX) > 5 || Math.abs(e.clientY - startY) > 5) {
      setIsDragging(true);
    }
  };

  const handleMouseUp = (index: number) => {
    if (!isDragging) {
      setCurrentImageIndex(index);
      setLightboxOpen(true);
    }
    setIsDragging(false);
  };

  return (
    <section
      id="panouri-section"
      className="
        relative mx-auto max-w-[1400px]
        px-4 sm:px-6
        pt-24 md:pt-32 xl:pt-44
        pb-12
      "
    >
      {/* Background: pink + greyed-pink + glow blobs (no ring) */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-pink-50 via-rose-50 to-rose-100/40" />
        <div className="absolute -top-12 -left-10 h-56 w-56 rounded-full bg-pink-200/35 blur-3xl" />
        <div className="absolute -bottom-12 -right-10 h-56 w-56 rounded-full bg-rose-200/35 blur-3xl" />
      </div>

      {/* Softer frame (no border/ring lines) */}
      <div
        className="
          rounded-3xl
          bg-white/35 backdrop-blur-xl
          shadow-[0_10px_40px_rgba(0,0,0,0.08)]
          px-4 sm:px-6
          py-10 md:py-14
        "
      >
        <div className="text-center">
          <Fade direction="up" delay={250} cascade damping={0.1} triggerOnce>
            <p className="text-xs tracking-[0.35em] uppercase text-gray-500 mb-3">
              Panouri pentru Evenimentul tău
            </p>
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-800">
              Inspirație pentru decorul perfect
            </h2>
            <p className="mt-3 text-sm md:text-base text-gray-600">
              Glisează pentru a vedea modele. Apasă pe o poză pentru fullscreen.
            </p>
          </Fade>
        </div>

        <div className="mt-10 relative">
          {isMounted && (
            <Carousel
              responsive={responsive}
              autoPlay
              autoPlaySpeed={3500}
              swipeable
              draggable={!isMobile}
              infinite
              keyBoardControl
              pauseOnHover
              showDots
              renderDotsOutside
              customDot={<CustomDot />}
              arrows
              customLeftArrow={<ArrowLeft />}
              customRightArrow={<ArrowRight />}
              containerClass="pb-10"
              itemClass="px-2"
            >
              {sliderImageUrl.map((imageUrl, index) => (
                <div
                  key={index}
                  onMouseDown={handleMouseDown}
                  onMouseMove={handleMouseMove}
                  onMouseUp={() => handleMouseUp(index)}
                  onMouseLeave={() => setIsDragging(false)}
                  className="select-none"
                >
                  <div
                    className="
                      group relative overflow-hidden rounded-2xl
                      bg-white/20
                      shadow-md hover:shadow-xl
                      transition
                    "
                  >
                    {/* Fixed-ish height to match the old taller look */}
                    <div className="h-56 sm:h-[400px] md:h-[400px] lg:h-[600px] w-full overflow-hidden">
                      <img
                        src={imageUrl.url}
                        alt={`Carousel ${index + 1}`}
                        draggable={false}
                        loading="lazy"
                        className="
                          h-full w-full object-cover
                          transition duration-500
                          group-hover:scale-[1.04]
                        "
                      />
                    </div>

                    {/* soft overlay on hover */}
                    <div
                      className="
                        pointer-events-none absolute inset-0
                        bg-gradient-to-t from-black/20 via-transparent to-transparent
                        opacity-0 group-hover:opacity-100
                        transition
                      "
                    />

                    {/* caption pill */}
                    <div className="absolute bottom-3 left-3">
                      <span
                        className="
                          inline-flex items-center rounded-full
                          bg-white/60 backdrop-blur
                          px-3 py-1 text-xs font-medium text-gray-700
                        "
                      >
                        Model {index + 1}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </Carousel>
          )}
        </div>
      </div>

      {lightboxOpen && (
        <Lightbox
          open={lightboxOpen}
          close={() => setLightboxOpen(false)}
          slides={sliderImageUrl.map((slide) => ({ src: slide.url }))}
          index={currentImageIndex}
        />
      )}
    </section>
  );
};

export default Slider;
