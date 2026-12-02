import { ProjectCardVariant } from './projectCard.variants';

export type InfoCards = {
    src: string,
    video: boolean,
    text: string,
}

export type CardStyles = {
  borderColor: string,
  rounded: string,
  bgColor: string,
}

export type VideoPlayerProps = {
  videoSrc: string
  sound?: boolean
  CardStyle: CardStyles
}

export type MediaProps = {
    src: string;
    video?: boolean;
    onClick: () => void;
    styles: CardStyles;
    className?: string;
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