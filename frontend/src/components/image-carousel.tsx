"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import React, { useEffect, useState } from "react";
import Link from "next/link";

function ImageCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const carouselSet = [
    {
      id: 1,
      url: "/posts/post1.jpeg",
      link: "https://www.instagram.com/p/DOtKOPEDKWk/?igsh=b2JtdHZpazFoeWF3",
    },
    {
      id: 2,
      url: "/posts/post2.jpeg",
      link: "https://www.instagram.com/p/DNf_SHZM6fY/?igsh=ZXhtbmNlYzMxdWZ1",
    },
    {
      id: 3,
      url: "/posts/post3.jpeg",
      link: "https://www.instagram.com/p/DNikfdTMLjT/?igsh=cGd6YWpweGY0YzN0",
    },
    {
      id: 4,
      url: "/posts/post4.jpeg",
      link: "https://www.instagram.com/p/DOJTPbvjGXC/?igsh=M3RpdWlxcG9sOGhp",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % carouselSet.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [carouselSet.length]);

  const getVisibleSlides = () => {
    const prevIndex =
      (currentIndex - 1 + carouselSet.length) % carouselSet.length;
    const nextIndex = (currentIndex + 1) % carouselSet.length;
    return [
      { ...carouselSet[prevIndex], position: "prev" },
      { ...carouselSet[currentIndex], position: "current" },
      { ...carouselSet[nextIndex], position: "next" },
    ];
  };

  return (
    <div className="w-full bg-gradient-to-tr from-slate-900 via-indigo-900 to-fuchsia-900 flex items-center justify-center relative overflow-hidden py-16">
      <div className="relative w-[700px] h-[420px]">
        {getVisibleSlides().map((slide) => {
          let x = 0;
          if (slide.position === "prev") x = -220;
          if (slide.position === "next") x = 220;

          const isCurrent = slide.position === "current";

          return (
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, scale: 0.8, x }}
              animate={{
                opacity: 1,
                scale: isCurrent ? 1.1 : 0.9,
                x,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className={`absolute left-1/2 -translate-x-1/2 rounded-xl overflow-hidden shadow-lg cursor-pointer ${
                isCurrent
                  ? "shadow-fuchsia-600/40 hover:scale-[1.15] hover:shadow-fuchsia-500/60"
                  : "opacity-80 blur-[1px]"
              }`}
              style={{
                width: isCurrent ? "260px" : "200px",
                height: isCurrent ? "360px" : "300px",
                top: isCurrent ? "20px" : "40px",
                zIndex: isCurrent ? 10 : 5,
              }}
            >
              <Link href={slide.link} target="_blank">
                <Image
                  src={slide.url}
                  alt={`post-${slide.id}`}
                  width={isCurrent ? 260 : 200}
                  height={isCurrent ? 360 : 300}
                  className="object-cover transition-transform duration-300"
                />
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default ImageCarousel;
