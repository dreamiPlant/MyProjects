"use client";

import Image from 'next/image'
import React, { useState } from "react";
import { useInView } from "react-intersection-observer";
import { VideoPlayerProps } from './projectCard.types';

export default function VideoPlayer({ mediaData, sound = true , CardStyle}: VideoPlayerProps) {

  const [mute,setMute] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);

  const {rounded, borderColor, bgColor} = CardStyle;


  const unmute = () => {
    console.log("mute")
      setMute(!mute)
  }

  const {ref, inView} = useInView({
    triggerOnce: true,
    rootMargin: "200px"
  })

  return (
    <div className='relativ'>
       
       
        {sound && isLoaded &&
        <div className='absolute z-10 m-2 -rotate-8 retro-pointer' onClick={unmute}>
            {mute ? <Image src="/Sound.svg" alt="" width={50} height={50}></Image>
            : <Image src="/NoSound.svg" alt="" width={40} height={50}></Image>
            }
        </div>
        }

      <div ref={ref} className={`z-0 relative overflow-hidden w-full aspect-video border-3 ${borderColor} ${rounded} ${bgColor}`}>
        {inView && (
        <video width="100%" height="100%" loop muted={mute} autoPlay playsInline preload="metadata" onLoadedData={() => setIsLoaded(true)}>
          <source src={mediaData.src} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        )}

        {!isLoaded && (
        <Image src="/loading.png" alt="" fill style={{ objectFit: 'cover' }} priority></Image>
        )}
      </div>
    </div>
  );
}