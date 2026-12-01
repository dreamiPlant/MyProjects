import type { InfoCards } from "@/components/ProjectCard/projectCard.types";

export type Project = {
    id: string;
    project: {
        title: string;
        videoSrc: string;
        sound?: false
        tags: string[];
        projectTitle: string;
        tdlr: string[];
        imageGallery: string[];
        infoCards: InfoCards[];
    };
};

export type VideoProject = Pick<
    Project["project"],
    "title" | "videoSrc" | "tdlr" 
>;


export type ImageProject = Pick<
    Project["project"],
    "imageGallery" | "tdlr"
>;

