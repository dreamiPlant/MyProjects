"use client";

import Image from 'next/image'
import React, { useState } from "react";

interface VideoPlayerProps {
  videoSrc: string
  sound?: boolean
}

export default function VideoPlayer({ videoSrc, sound = true }: VideoPlayerProps) {

  const [mute,setMute] = useState(true);

  const unmute = () => {
    console.log("mute")
      setMute(!mute)
  }

  return (
    <div className='relativ'>
        {sound &&
        <div className='absolute z-10 m-2 -rotate-8 retro-pointer' onClick={unmute}>
            {mute ? <Image src="/Sound.svg" alt="" width={50} height={50}></Image>
            : <Image src="/NoSound.svg" alt="" width={40} height={50}></Image>
            }
        </div>
        }

      <div className="z-0 overflow-hidden w-full aspect-video border-3 border-hotBlue bg-background">
        <video width="100%" height="100%" loop muted={mute} autoPlay playsInline preload="none">
          <source src={videoSrc} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
    </div>
  );
}