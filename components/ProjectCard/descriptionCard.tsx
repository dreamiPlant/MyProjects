"use client";

import { CardStyles } from './media';
import Media from './media';

type InfoCard = {
  src: string,
  video: boolean,
  text: string,
}

interface DescriptionCardImageProps {
  imgObj: {
    src: string,
    video?: boolean,
    text: string,
  }
  onImageClick: () => void;

  styles: CardStyles;

  reversed?: boolean,
}

function DescriptionCardImage({ imgObj : {src, video = false, text}, onImageClick, styles, reversed = false}: DescriptionCardImageProps) {

  const direction = reversed
    ? "lg:flex-row-reverse"
    : "lg:flex-row";

  return (
    <div className={`flex lg:flex-row ${direction} gap-4`}>
        <Media src={src} video={video} onClick={onImageClick} styles={styles} className=''></Media>
      
      <p className='w-full lg:w-xl'>{text}</p>
    </div>
  )
}


interface DescriptionCardProps {
  infoCards: InfoCard[],
  images: string[]
  onImageClick: (image: string) => void;

  styles: CardStyles;
}

export default function DescriptionCard({ infoCards, images, onImageClick, styles}: DescriptionCardProps) {
  
  return (
    <div className='flex flex-col gap-4' >
      
      {infoCards.map((infoCard, index) => {
      const reversed = index % 2 === 0;
        return (
          <DescriptionCardImage reversed={reversed} styles={styles} key={index} imgObj={infoCard} onImageClick={()=> onImageClick(infoCard.src)}></DescriptionCardImage>
        )
      })}

      <div className='flex flex-row w-full gap-4 align-center justify-center flex-wrap'>
        {images.map((image, index) => (

          <Media src={image} key={index} video={false} onClick={()=> onImageClick(image)} styles={styles} className=''></Media>

          
        ))}
      </div>
    </div>
  )

}
