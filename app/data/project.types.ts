import type { InfoCards } from "@/components/ProjectCard/projectCard.types";
import type { MediaData } from "@/components/ProjectCard/projectCard.types";
import { Url } from "next/dist/shared/lib/router/router";

export type Project = {
    id: string;
    project: {
        title: string;
        mediaData: MediaData;
        sound?: boolean;
        tags: string[];
        projectTitle: string;
        tdlr: string[];
        imageGallery: MediaData[];
        infoCards: InfoCards[];
        projectLink? : string;
    };
};

export type VideoProject = Pick<
    Project["project"],
    "title" | "mediaData" | "sound" | "tdlr" 
>;


export type ImageProject = Pick<
    Project["project"],
    "imageGallery" | "tdlr"
>;

