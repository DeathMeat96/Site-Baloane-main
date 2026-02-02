"use client";

import * as React from "react";
import { Fade } from "react-awesome-reveal";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import PhotoAlbum, { Photo } from "react-photo-album";
import slidesData from "./slides";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Gallery = () => {
  const [index, setIndex] = React.useState(-1);

  // Responsive column count
  const [columns, setColumns] = React.useState(5);

  React.useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) setColumns(2);
      else if (window.innerWidth < 1024) setColumns(3);
      else setColumns(5);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Helper: chunk array into slides
  const chunkArray = <T,>(arr: T[], size: number) => {
    const result: T[][] = [];
    for (let i = 0; i < arr.length; i += size) {
      result.push(arr.slice(i, i + size));
    }
    return result;
  };

  const IMAGES_PER_SLIDE = 20;
  const slidesGrouped = chunkArray<Photo>(slidesData, IMAGES_PER_SLIDE);

  const GAP = 3; // <- one value for equal horizontal + vertical spacing

  return (
    <div id="gallery-section" className="bg-gray-50 py-16 relative">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <Fade direction="up" delay={400} cascade damping={0.1} triggerOnce>
            <h2 className="text-3xl font-normal text-gray-900 mb-12 uppercase tracking-widest">
              Gallery
            </h2>
          </Fade>
        </div>

        <div className="relative">
          <Swiper
            spaceBetween={40}
            slidesPerView={1}
            modules={[Navigation]}
            navigation={{
              prevEl: ".swiper-button-prev-custom",
              nextEl: ".swiper-button-next-custom",
            }}
          >
            {slidesGrouped.map((slidePhotos, slideIdx) => (
              <SwiperSlide key={slideIdx}>
                <PhotoAlbum
                  layout="columns"
                  photos={slidePhotos}
                  columns={columns}
                  spacing={GAP}
                  padding={GAP} // optional, but makes the outer edge match the same gap
                  onClick={({ index: current }) =>
                    setIndex(slideIdx * IMAGES_PER_SLIDE + current)
                  }
                  renderPhoto={({ photo, wrapperStyle, imageProps }) => (
                    <div
                      style={{
                        ...wrapperStyle,     // <-- IMPORTANT: keep library sizing + spacing
                        overflow: "hidden",
                        borderRadius: 8,
                      }}
                    >
                      <img
                        {...imageProps}
                        src={photo.src}
                        alt=""
                        loading="lazy"
                        style={{
                          ...imageProps.style, // <-- IMPORTANT: keep calculated dimensions
                          width: "100%",
                          height: "auto",      // <-- preserves each image’s aspect ratio
                          display: "block",
                        }}
                      />
                    </div>
                  )}
                />
              </SwiperSlide>
            ))}
          </Swiper>

          <button
            className="swiper-button-prev-custom absolute left-0 top-1/2 -translate-y-1/2 z-10
                       bg-white/70 hover:bg-white text-gray-800
                       shadow-lg rounded-full p-4 transition"
          >
            <ChevronLeft className="w-7 h-7" />
          </button>

          <button
            className="swiper-button-next-custom absolute right-0 top-1/2 -translate-y-1/2 z-10
                       bg-white/70 hover:bg-white text-gray-800
                       shadow-lg rounded-full p-4 transition"
          >
            <ChevronRight className="w-7 h-7" />
          </button>
        </div>

        <Lightbox
          index={index}
          slides={slidesData.map((img) => ({ src: img.src }))}
          open={index >= 0}
          close={() => setIndex(-1)}
        />
      </div>
    </div>
  );
};

export default Gallery;
