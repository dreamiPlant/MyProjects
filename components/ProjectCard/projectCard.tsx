"use client";

import { estrella } from '@/app/ui/fonts'
import Image from 'next/image'
import React, { useState } from "react";

import VideoPlayer from '../videoPlayer';
import DescriptionCard from '../descriptionCard';
import { projectCardVariants, type ProjectCardVariant } from './projectCard.variants';

//Add variables of type


interface ProjectCardProps {
  title: string,
  videoSrc: string,
  sound?: boolean,
  tags: string[],
  projectTitle: string,
  tdlr: string []

  infoCards: {
    src: string,
    video: boolean,
    text: string,
  }[]
  ,
  imageGallery: string[]

  variant?: ProjectCardVariant;
}


export default function ProjectCard({ title, videoSrc, sound = true, tags, projectTitle, tdlr, infoCards, imageGallery, variant ="bluePixel" }: ProjectCardProps) {

  const [isExpanded, setIsExpanded] = useState(false);
  const [imageFull, setImageFull] = useState ("");

  const handleImageClick = (imgSrc : string) => {
    setImageFull(imgSrc)
  }

  const { fontWeight, borderColor, textColor, bgColor, titlefont, rounded, paddingX} = projectCardVariants[variant];

  return (
    <section title="project section" className="flex flex-col font-sans bg-white dark:bg-black min-h-4xl relative">
      {imageFull && (
        <div className='fixed top-0 w-full h-screen flex align-center z-50 justify-center items-center'>
        <div onClick={() => setImageFull("")} className={`aspect-[7/5] border-3 relative h-[90%] retro-pointer ${borderColor}`}>
          <Image src={imageFull} alt="" fill className="object-cover"></Image>
        </div>
        </div>
      )} 

      <div className="flex w-full min-h-screen flex-col s:justify-between py-4 px-8 s:items-start gap-4 lg:gap-16 lg:flex-row xl:justify-center">
        <div className={`transition-[width] duration-800 flex ease-in-out ${isExpanded ? `lg:w-md w-full` : `w-full lg:w-4xl`}
          flex flex-col items-start justify-start gap-4 text-center sm:items-start sm:text-left md:@container`}>
          <div className={`z-20 w-full text-right transition-[all] duration-800  ease-in-out  md:@xl:translate-y-8 md:@xl:translate-x-10 translate-y-7 translate-x-6 md:@container`}>
            <h2 className={`md:text-3xl text-5xl transition-[all] duration-800  ease-in-out  ${titlefont} ${fontWeight} ${textColor} dark:${textColor} md:@md:text-7xl`}>
              {title}
            </h2>
          </div>

          <div className="w-full">
            <VideoPlayer
              videoSrc={videoSrc}
              sound={sound}
              borderColor={borderColor}
              rounded={rounded}
            ></VideoPlayer>
          </div>

          <div className='flex gap-2 flex-wrap retro-cursor' title='tags'>
            {tags.map((tag, index) => (
              <p key={index} className={`retro-cursor ${bgColor} ${rounded} flex h-8 items-center justify-center gap-2 ${paddingX} text-white w-fit`}
                >
                {tag}
              </p>
            ))}

          </div>
        </div>

        

        <div className='flex flex-col gap-2 lg:my-20 lg:w-3xl w-full xl:justify-start'>
          <h3 className='text-xl'>
            {projectTitle}
          </h3>
          
          {tdlr.map((text, index) => (
            <p key={index} className='md:w-x w-full'
              >
              {text}
              <br></br>
            </p>
          ))}
            
          {infoCards.length === 0 ? imageGallery.length === 0 
            ? null
            : (
            <button className={`retro-pointer border ${borderColor} flex h-8 w-full items-center justify-center gap-2 ${rounded} ${paddingX} ${textColor} transition-colors hover:text-white hover:${bgColor} md:w-fit`}
            onClick={() => setIsExpanded(!isExpanded)}
            >
              {isExpanded ? `>> less` : `<< more`}
            </button>
            )
            : (
            <button className={`retro-pointer border ${borderColor} flex h-8 w-full items-center justify-center gap-2 ${rounded} ${paddingX} ${textColor} transition-colors hover:text-white hover:${bgColor} md:w-fit`}
            onClick={() => setIsExpanded(!isExpanded)}
            >
              {isExpanded ? `>> less` : `<< more`}
            </button>
            )
          }

          <div title='hidden section' className={`${isExpanded ? `h-xl w-full` : `h-0 w-0`} overflow-hidden transition-all duration-800 flex flex-col height gap-4 `}>

            <DescriptionCard
              infoCards={infoCards}
              images={imageGallery}
              onImageClick={handleImageClick}
              borderColor={borderColor}
              rounded={rounded}
              bgColor={bgColor}
            ></DescriptionCard>

          </div>


        </div>


      </div>
    </section>
  );
}