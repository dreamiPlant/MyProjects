"use client";

import Image from "next/image";
import { useState } from 'react';

import DynamicImage from "./dynamicImage";


interface imageProps {
  src: string[];
  color: string;
}

export default function ImageCarusell({ src, color }: imageProps) {

  const [activeIndex, setActiveIndex] = useState(2);

  return (
    <div className='relative w-full h-[500px] overflow-hidden'>
      {[-1,0,1].map(offset => {
        const index = (activeIndex + offset + src.length) % src.length;

        const singleSRC = src[index];

        if (Math.abs(offset) > 1) return null;
        return (

          <div key={index} className={`absolute top-1/2 left-1/2
                           w-[220px] aspect-[7/5]
                           rounded-2xl overflow-hidden
                           border-3
                           transition-transform duration-500 ease-in-out

                            ${offset === 0
                          ? "[--s:2] md:[--s:2] lg:[--s:3]"
                          : "[--s:0.3]"
        }

                           `}
            style={{
              borderColor: `var(--${color})`,
              transform: `
                            translate(-50%, -50%)
                            translate(${offset * 400}px,
                                      ${offset * 200}px)
                            scale(var(--s))
                            
                        `
            }}>
            <DynamicImage src={singleSRC}></DynamicImage>


          </div>



        )
      })}

      <button id="next"
        onClick={() =>
          setActiveIndex(prev => (prev + 1) % src.length)
        }
      >
        <div className="absolute top-30 right-[clamp(4px,10vw,200px)] p-8 retro-pointer origin-right lg:scale-none md:scale-50 scale-30">
          <svg xmlns="http://www.w3.org/2000/svg" width="91" height="162" viewBox="0 0 91 162" fill="none">
            <path d="M10.001 151.5C10.001 151.5 80.7509 99.3942 80.751 80.7504C80.7511 62.1066 10.001 10.001 10.001 10.001" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" stroke={`var(--${color})`} />

          </svg>

        </div>


      </button>

      <button id="prev" className="absolute flex left-[clamp(4px,10vw,200px)] top-30 z-50 p-8 retro-pointer origin-left lg:scale-none md:scale-50 scale-30"
        onClick={() =>
          
          setActiveIndex(prev => (prev - 1 + src.length) % src.length)
          
        }
      >

        <svg xmlns="http://www.w3.org/2000/svg" width="91" height="162" viewBox="0 0 91 162" fill="none">
          <path d="M80.75 151.5C80.75 151.5 10.0001 99.3942 10 80.7504C9.99988 62.1066 80.75 10.001 80.75 10.001" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" stroke={`var(--${color})`} />
        </svg>

      </button>


    </div>
  );


}
