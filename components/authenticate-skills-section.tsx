"use client";

import { useState } from "react";
import Image from "next/image";

function ImageStack({ images, reverse }: { images: string[]; reverse?: boolean }) {
  const [frontIndex, setFrontIndex] = useState(1);

  return (
    <div className="relative w-full h-[400px] md:h-[500px] group">
      {images.map((src, index) => {
        const isFront = index === frontIndex;
        // The two images are offset. 
        // 0: top/bottom offset, 1: opposite offset
        const positionClass =
          index === 0
            ? reverse
              ? "top-[5%] right-[5%]"
              : "top-[5%] left-[5%]"
            : reverse
            ? "bottom-[5%] left-[5%]"
            : "bottom-[5%] right-[5%]";

        return (
          <div
            key={src}
            onMouseEnter={() => setFrontIndex(index)}
            className={`absolute w-[75%] h-[70%] rounded-lg overflow-hidden border-8 border-white bg-white transition-all duration-500 ease-out cursor-pointer ${positionClass} ${
              isFront
                ? "z-20 shadow-2xl scale-105"
                : "z-10 shadow-md scale-95 opacity-80 hover:opacity-100"
            }`}
          >
            <Image
              src={src}
              alt={`SkillKwiz professional ${index}`}
              fill
              className="object-cover"
            />
          </div>
        );
      })}
    </div>
  );
}

export default function AuthenticateSkillsSection() {
  return (
    <section className="py-16 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Left side stacked images */}
          <div className="w-full md:w-1/3">
            <ImageStack
              images={[
                "/images/homepage/skills_2.png",
                "/images/homepage/skills_1.png",
              ]}
            />
          </div>

          {/* Center content */}
          <div className="w-full md:w-1/3 text-center my-8 md:my-0 z-20">
            <h2 className="text-3xl font-bold text-[#00418d] mb-4">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>
            <p className="text-gray-700">
              SkillKwiz ensures professionals are evaluated accurately in their
              chosen fields. Our secure testing centers provide authenticated
              skill assessments, giving you instant access to verified
              reports—eliminating the need for lengthy technical interviews.
            </p>
          </div>

          {/* Right side stacked images */}
          <div className="w-full md:w-1/3">
            <ImageStack
              images={[
                "/images/homepage/skills_4.png",
                "/images/homepage/skills_3.png",
              ]}
              reverse
            />
          </div>
        </div>
      </div>
    </section>
  );
}
