import { Url } from 'next/dist/shared/lib/router/router';
import { ProjectCardVariant } from './projectCard.variants';
import { Project } from '@/app/data/project.types';

export type InfoCards = {
    mediaData: MediaData,
    video: boolean,
    text: string,
}

export type CardStyles = {
  borderColor: string,
  rounded: string,
  bgColor: string,
}

export type VideoPlayerProps = {
  mediaData: MediaData;
  sound?: boolean
  CardStyle: CardStyles
}

export type MediaProps = {
    mediaData: MediaData;
    video?: boolean;
    onClick: () => void;
    styles: CardStyles;
    className?: string;
}

export type MediaData = {
  src: string,
  alt?: string,
}

export type ProjectCardProps = {
  title: string,
  mediaData: MediaData,
  sound?: boolean,
  tags: string[],
  projectTitle: string,
  tdlr: string [],
  imageGallery: MediaData[]
  projectLink? : string;

  infoCards: InfoCards[],

  variant?: ProjectCardVariant;
}


export type DescriptionCardImageProps = {
  imgObj: {
    mediaData: MediaData,
    video?: boolean,
    text: string,
  }
  onImageClick: () => void;

  styles: CardStyles;

  reversed?: boolean,
}

export type DescriptionCardProps = {
  infoCards: InfoCards[],
  images?: MediaData[]
  onImageClick: (image: string) => void;

  styles: CardStyles;
}


