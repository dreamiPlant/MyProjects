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
  onImageClick:() => void;
}

function DescriptionCardImageLeft({ imgObj : {src, video = false, text}, onImageClick}: DescriptionCardImageProps) {
  return (
    <div className='flex lg:flex-row flex-col-reverse gap-4'>
        {video ? 
        <div className={`w-full lg:w-md relative border-3 border-hotBlue`} >
        <VideoPlayer videoSrc={src} sound={false}></VideoPlayer>
        </div>
        : 
        <div onClick={()=> onImageClick()} className={`retro-pointer w-full lg:w-md relative border-3 border-hotBlue aspect-[7/5] hover:border-4`} >
        <Image src={src} alt="" fill style={{ objectFit: 'cover' }}></Image>
        </div>
        }
      
      <p className='w-full lg:w-xl'>{text}</p>
    </div>
  )
}

function DescriptionCardImageRight({ imgObj : {src, video = false, text }, onImageClick}: DescriptionCardImageProps) {
  return (
    <div className='flex lg:flex-row flex-col h-md gap-4'>
      <p  className='w-full lg:w-xl'>{text}</p>
      {video ? 
        <div className={`w-full lg:w-md relative border-3 border-hotBlue`} >
        <VideoPlayer videoSrc={src} sound={false}></VideoPlayer>
        </div>
        : 
        <div onClick={()=> onImageClick()} className={`retro-pointer w-full lg:w-md relative border-3 border-hotBlue aspect-[7/5] hover:border-4`} >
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
  onImageClick:(image:string) => void;
}

export default function DescriptionCard({ infoCards, images, onImageClick}: DescriptionCardProps) {
  

  return (
    <div className='flex flex-col gap-4' >
      
      {infoCards.map((infoCard, index) =>
        index % 2 === 0 ? (
          <DescriptionCardImageLeft key={index} imgObj={infoCard} onImageClick={()=> onImageClick(infoCard.src)}></DescriptionCardImageLeft>
        ) : (
          <DescriptionCardImageRight key={index} imgObj={infoCard}  onImageClick={()=> onImageClick(infoCard.src)}></DescriptionCardImageRight>
        )
      )}

      <div className='flex flex-row w-full gap-4 align-center justify-center flex-wrap'>
        {images.map((image, index) => (
          <div key={index} onClick={()=> onImageClick(image)} className={`retro-pointer w-full lg:w-xs relative border-3 hover:border-4 border-hotBlue aspect-[7/5]`} >
              <Image src={image} alt="" fill style={{ objectFit: 'cover' }}></Image>
          </div>
        ))}
      </div>
    </div>
  )

}
