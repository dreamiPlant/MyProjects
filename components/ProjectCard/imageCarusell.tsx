"use client";
import { useState } from 'react';
import Image from "next/image";
import { MediaData } from './projectCard.types';


export type imageProps = {
  imageData: MediaData[];
  borderColor: string;
}

export default function ImageCarusell({ imageData, borderColor }: imageProps) {

  const [activeIndex, setActiveIndex] = useState(2);

  return (

    console.log("Number of images:", imageData.length),
    console.log("All images:", imageData),
    console.log("Active index:", activeIndex),

    <div className='relative w-full h-dvh overflow-hidden'>
      {[-2, -1, 0, 1, 2].map(offset => {
        const index = (activeIndex + offset + imageData.length) % imageData.length;

        //const singleSRC = src[index];

        const image = imageData[index]

        if (Math.abs(offset) > 1) return null;
        return (

          <div key={index} className={`absolute top-1/2 left-1/2 h-48 aspect-[5/7] rounded-xl overflow-hidden border-2 transition-transform duration-500 ease-in-out
            ${offset === 0 ? "[--s:2] md:[--s:2] lg:[--s:3]" : "[--s:0.3]"
            }`}
            style={{
              borderColor: `var(--${borderColor})`,
              transform: `translate(-50%, -50%)
                          translate(${offset * 300}px, ${offset * 200}px)
                          scale(var(--s))     
            `}}>
            <Image src={image.src} alt={image.alt ?? ""} fill className="object-cover"></Image>

          </div>

        )
      })}

      <button id="next"
        onClick={() =>
          setActiveIndex(prev => (prev + 1) % imageData.length)
        }
      >
        <div className="absolute top-60 right-[clamp(4px,10vw,200px)] p-8 retro-pointer origin-right lg:scale-none md:scale-50 scale-30">
          <svg xmlns="http://www.w3.org/2000/svg" width="91" height="162" viewBox="0 0 91 162" fill="none">
            <path d="M10.001 151.5C10.001 151.5 80.7509 99.3942 80.751 80.7504C80.7511 62.1066 10.001 10.001 10.001 10.001" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" stroke={`var(--${borderColor})`} />

          </svg>

        </div>


      </button>

      <button id="prev" className="absolute flex left-[clamp(4px,10vw,200px)] top-60 z-50 p-8 retro-pointer origin-left lg:scale-none md:scale-50 scale-30"
        onClick={() =>

          setActiveIndex(prev => (prev - 1 + imageData.length) % imageData.length)

        }
      >

        <svg xmlns="http://www.w3.org/2000/svg" width="91" height="162" viewBox="0 0 91 162" fill="none">
          <path d="M80.75 151.5C80.75 151.5 10.0001 99.3942 10 80.7504C9.99988 62.1066 80.75 10.001 80.75 10.001" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" stroke={`var(--${borderColor})`} />
        </svg>

      </button>


    </div>
  );


}
