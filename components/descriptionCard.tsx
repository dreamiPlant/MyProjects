"use client";

import Image from 'next/image'
import React, { useState } from "react";

import VideoPlayer from './videoPlayer';

interface DescriptionCardImageProps {
  imgObj: {
    src: string,
    video?: boolean,
    text: string,
  }
}

function DescriptionCardImageLeft({ imgObj : {src, video = false, text}}: DescriptionCardImageProps) {
  return (
    <div className='flex lg:flex-row flex-col-reverse gap-4'>
        {video ? 
        <div className={`w-full lg:w-md relative border-3 border-hotBlue`} >
        <VideoPlayer videoSrc={src} sound={false}></VideoPlayer>
        </div>
        : 
        <div className={`w-full lg:w-md relative border-3 border-hotBlue aspect-[7/5]`} >
        <Image src={src} alt="" fill style={{ objectFit: 'cover' }}></Image>
        </div>
        }
      
      <p className='w-full lg:w-xl'>{text}</p>
    </div>
  )
}

function DescriptionCardImageRight({ imgObj : {src, video = false, text }}: DescriptionCardImageProps) {
  return (
    <div className='flex lg:flex-row flex-col h-md gap-4'>
      <p  className='w-full lg:w-xl'>{text}</p>
      {video ? 
        <div className={`w-full lg:w-md relative border-3 border-hotBlue`} >
        <VideoPlayer videoSrc={src} sound={false}></VideoPlayer>
        </div>
        : 
        <div className={`w-full lg:w-md relative border-3 border-hotBlue aspect-[7/5]`} >
        <Image src={src} alt="" fill style={{ objectFit: 'cover' }}></Image>
        </div>
        }
    </div>
  )
}

interface DescriptionCardProps {
  infoCards: {
    src: string,
    video: boolean,
    text: string,
  }[]
  ,
  images: string[]
}

export default function DescriptionCard({ infoCards, images }: DescriptionCardProps) {
  return (
    <div className='flex flex-col gap-4'>
      {infoCards.map((inforCard, index) =>
        index % 2 === 0 ? (
          <DescriptionCardImageLeft key={index} imgObj={inforCard}></DescriptionCardImageLeft>
        ) : (
          <DescriptionCardImageRight key={index} imgObj={inforCard}></DescriptionCardImageRight>
        )
      )}

      <div className='flex flex-row w-full gap-4 align-center justify-center flex-wrap'>
        {images.map((image, index) => (
          <div key={index} className={`w-full lg:w-xs relative border-3 border-hotBlue aspect-[7/5]`} >
              <Image src={image} alt="" fill style={{ objectFit: 'cover' }}></Image>
          </div>
        ))}
      </div>
    </div>
  )

}
