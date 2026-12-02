import Image from "next/image";
import VideoPlayer from "./videoPlayer";
import { MediaProps } from "./projectCard.types";

export default function Media({ mediaData, video = false, onClick, styles, className="", }: MediaProps){

    const {rounded, borderColor, bgColor} = styles;


    const baseClasses =  `w-full lg:w-md relative border-3 overflow-hidden ${rounded} ${borderColor} ${bgColor} ${className}`;

    if (video) {
        return (
            <div className={baseClasses}>
                <VideoPlayer
                    mediaData={mediaData}
                    sound={false}
                    CardStyle={styles}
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
                src={mediaData.src}
                alt={mediaData.alt ?? ""}
                fill
                className="object-cover"
            />
        </div>
    );

}