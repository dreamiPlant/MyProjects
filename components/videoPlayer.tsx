"use client";

import { inView } from 'motion';
import Image from 'next/image'
import React, { useState } from "react";
import { useInView, useOnInView } from "react-intersection-observer";

interface VideoPlayerProps {
  videoSrc: string
  sound?: boolean
  borderColor: string
  rounded: string
}

export default function VideoPlayer({ videoSrc, sound = true , borderColor, rounded}: VideoPlayerProps) {

  const [mute,setMute] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);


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

      <div ref={ref} className={`z-0 relative overflow-hidden w-full aspect-video border-3 ${borderColor} ${rounded} bg-background`}>
        {inView && (
        <video width="100%" height="100%" loop muted={mute} autoPlay playsInline preload="metadata" onLoadedData={() => setIsLoaded(true)}>
          <source src={videoSrc} type="video/mp4" />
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