"use client";

import Media from './media';

import { DescriptionCardProps,  DescriptionCardImageProps } from './projectCard.types';




export default function DescriptionCard({ infoCards, images, onImageClick, styles}: DescriptionCardProps) {
  
  return (
    <div className='flex flex-col gap-4' >
      
      {infoCards.map((infoCard, index) => {
      const reversed = index % 2 === 0;
        return (
          <DescriptionCardImage reversed={reversed} styles={styles} key={index} imgObj={infoCard} onImageClick={()=> onImageClick(infoCard.mediaData.src)}></DescriptionCardImage>
        )
      })}

      <div className='flex flex-row w-full gap-4 align-center justify-center flex-wrap'>
        {images?.map((image, index) => (

          <Media mediaData={image} key={index} video={false} onClick={()=> onImageClick(image.src)} styles={styles} className=''></Media>

          
        ))}
      </div>
    </div>
  )

}


function DescriptionCardImage({ imgObj : {mediaData, video = false, text}, onImageClick, styles, reversed = false}: DescriptionCardImageProps) {

  const direction = reversed
    ? "lg:flex-row-reverse"
    : "lg:flex-row";

  return (
    <div className={`flex lg:flex-row ${direction} gap-4`}>
        <Media mediaData={mediaData} video={video} onClick={onImageClick} styles={styles} className=''></Media>
      
      <p className='w-full lg:w-xl'>{text}</p>
    </div>
  )
}