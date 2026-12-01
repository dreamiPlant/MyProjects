import Image from "next/image";
import VideoPlayer from "./videoPlayer";


export type CardStyles = {
  borderColor: string,
  rounded: string,
  bgColor: string,
}

type MediaProps = {
    src: string;
    video?: boolean;
    onClick: () => void;
    styles: CardStyles;
    className?: string;
}

export default function Media({ src, video = false, onClick, styles, className="", }: MediaProps){

    const {rounded, borderColor, bgColor} = styles;

    const baseClasses =  `w-full lg:w-md relative border-3 overflow-hidden ${rounded} ${borderColor} ${bgColor} ${className}`;

    if (video) {
        return (
            <div className={baseClasses}>
                <VideoPlayer
                    rounded={rounded}
                    borderColor={borderColor}
                    videoSrc={src}
                    sound={false}
                />
            </div>
        );
    }

    return (
        <div
            onClick={onClick}
            className={`
                ${baseClasses}
                retro-pointer aspect-[7/5] hover:border-4
            `}
        >
            <Image
                src={src}
                alt=""
                fill
                className="object-cover"
            />
        </div>
    );

}