"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

interface DynamicImageProps {
  src: string;
}

export default function DynamicImage({ src }: DynamicImageProps) {
  const [aspectRatio, setAspectRatio] = useState({height: 9, width: 16});

    const handleImageLoad = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
        const target = e.target as HTMLImageElement;
        const {naturalHeight, naturalWidth} = target;

       if (naturalHeight / naturalWidth > 1.7) {
    setAspectRatio({ height: 9, width: 16 });
    } else {
    setAspectRatio({ height: 5, width: 7 });
    }
    } 


  return (
    <Image src={src} alt="" onLoad={handleImageLoad} fill style={{ objectFit: 'cover' }}></Image>
  );
}
