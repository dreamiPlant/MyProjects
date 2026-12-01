import { ProjectCardVariant } from './projectCard.variants';
import { CardStyles } from './media';

export type InfoCards = {
    src: string,
    video: boolean,
    text: string,
}


export type ProjectCardProps = {
  title: string,
  videoSrc: string,
  sound?: boolean,
  tags: string[],
  projectTitle: string,
  tdlr: string []
  ,
  imageGallery: string[]

  infoCards: InfoCards[],

  variant?: ProjectCardVariant;
}


export type DescriptionCardImageProps = {
  imgObj: {
    src: string,
    video?: boolean,
    text: string,
  }
  onImageClick: () => void;

  styles: CardStyles;

  reversed?: boolean,
}

export type DescriptionCardProps = {
  infoCards: InfoCards[],
  images: string[]
  onImageClick: (image: string) => void;

  styles: CardStyles;
}