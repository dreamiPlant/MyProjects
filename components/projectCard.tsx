"use client";

import { estrella } from '@/app/ui/fonts'
import Image from 'next/image'
import React, { useState } from "react";


interface VideoPlayerProps {
  videoSrc: string
}

function VideoPlayer({ videoSrc }: VideoPlayerProps) {
  return (
    <div>
      <div className="overflow-hidden w-full aspect-video border-3 border-hotBlue bg-background">
        <video width="100%" height="100%" loop muted autoPlay playsInline preload="none">
          <source src={videoSrc} type="video/mp4" />
          {/* <track
                        src="/path/to/captions.vtt"
                        kind="subtitles"
                        srcLang="en"
                        label="English"
                    /> */}
          Your browser does not support the video tag.
        </video>
      </div>
    </div>

  );
}

interface DescriptionCardImageProps {
  imgObj: {
    src: string,
    text: string,
  }
}

function DescriptionCardImageLeft({ imgObj }: DescriptionCardImageProps) {
  return (
    <div className='flex flex-row height gap-4 '>
      <div className='w-full h-69 aspect-[7/5] relative border-3 border-hotBlue'>
        <Image src={imgObj.src} alt="" fill style={{ objectFit: 'cover' }}></Image>
      </div>
      <p>{imgObj.text}</p>
    </div>
  )
}

function DescriptionCardImageRight({ imgObj }: DescriptionCardImageProps) {
  return (
    <div className='flex flex-row height gap-4 '>
      <p>{imgObj.text}</p>
      <div className='w-full h-69 relative border-3 border-hotBlue'>
        <Image src={imgObj.src} alt="" fill style={{ objectFit: 'cover' }}></Image>
      </div>
    </div>
  )
}

interface DescriptionCardProps {
  infoCards: {
    src: string,
    text: string,
  }[]
  ,
  images: string[]
}

function DescriptionCard({ infoCards, images }: DescriptionCardProps) {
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
          <div key={index} className={`w-xs min-w-xs aspect-[7/5] relative border-3 border-hotBlue`}>
            <Image src={image} alt="" fill style={{ objectFit: 'cover' }}></Image>
          </div>
        ))}
      </div>



    </div>
  )

}


interface ProjectCardProps {
  title: string,
  videoSrc: string,
  tags: string[],
  projectTitle: string,
  tdlr: string

  infoCards: {
    src: string,
    text: string,
  }[]
  ,
  imageGallery: string[]
}


export default function ProjectCard({ title, videoSrc, tags, projectTitle, tdlr, infoCards, imageGallery }: ProjectCardProps) {

  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <section title="project section" className="flex flex-col font-sans bg-white dark:bg-black min-h-4xl">
      <div className="flex w-full min-h-screen flex-col gap-2 s:justify-between py-4 px-16 s:items-start md:gap-16 md:flex-row">
        <div className={`transition-[width] duration-800  ease-in-out ${isExpanded ? `w-md` : `w-7xl`} 
          flex flex-col items-start justify-start gap-4 text-center sm:items-start sm:text-left @container`}>
          <div className={`w-full text-right transition-[all] duration-800  ease-in-out  @xl:translate-y-8 @xl:translate-x-10 translate-y-7 translate-x-8 @container`}>
            <h2 className={`@md:text-7xl text-3xl transition-[all] duration-800  ease-in-out  font-pixel font-semibold text-hotBlue dark:text-hotBlue`}>
              {title}
            </h2>
          </div>

          <div className="w-full">
            <VideoPlayer
              videoSrc={videoSrc}
            ></VideoPlayer>
          </div>

          <div className='flex gap-2 flex-wrap retro-cursor'>
            {tags.map((tag, index) => (
              <button key={index} className="retro-cursor bg-hotBlue flex h-8 w-full items-center justify-center gap-2 px-2 text-white md:w-fit"
                /* onClick={() => setIsExpanded(!isExpanded)} */>
                {tag}
              </button>
            ))}

          </div>
        </div>

        <div className='flex flex-col my-20 gap-2 w-3xl'>
          <h3 className='text-xl'>
            {projectTitle}
          </h3>
          <p className='w-xl'>
            {tdlr}
          </p>

          <button className="retro-pointer border border-hotBlue flex h-8 w-full items-center justify-center gap-2 px-2 text-hotBlue transition-colors hover:text-white hover:bg-hotBlue md:w-fit"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? `>> less` : `<< more`}
          </button>


          <div title='hidden section' className={`${isExpanded ? `h-xl w-full` : `h-0 w-0`} overflow-hidden transition-all duration-800 flex flex-col height gap-4 `}>

            <DescriptionCard
              infoCards={infoCards}
              images={imageGallery}

            ></DescriptionCard>

          </div>


        </div>


      </div>
    </section>
  );
}