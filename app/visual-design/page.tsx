import ProjectCard from "@/components/ProjectCard/projectCard";
import Footer from "@/components/footer";
import Heart from "@/components/heart"
import ImageCarusell from "@/components/ProjectCard/imageCarusell";
import Link from "next/link";

import { blenderProject } from "../data/projects";
import { creativeCodingProjects } from "../data/projects";
import { brandingProjects } from "../data/projects";
import { photographs } from "../data/projects";

import VideoPlayer from "@/components/ProjectCard/videoPlayer";
///Visual Design Page 

export default function Home() {

  return (
    <main className="relative flex flex-col justify-center font-sans bg-white dark:bg-black">

      
            <Link href="/" className={`z-50 absolute top-4 left-4 top-2 retro-pointer border flex h-8 w-full border-hotBlue items-center justify-center gap-2 px-2 text-hotBlue transition-colors hover:text-white hover:bg-hotBlue md:w-fit`}>
              {`<- Development`}
            </Link>
            

            
      <div className="relative z-10 flex w-full min-h-screen flex-col items-center lg:justify-center gap-6 py-32 px-16">
        <Heart></Heart>
        <div className=" flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className={`font-estrella max-w-full lg:text-[13rem] text-9xl font-medium text-perfectPink dark:text-perfectPink`}>
            Visual Design
          </h1>
        </div>
        <div id="" title="my work overview" className="flex w-full flex-col items-center gap-6 s:justify-between py-4 px-16 bg-white dark:bg-black s:items-start">

          <div className=" flex flex-wrap gap-4">
            <a className="retro-pointer border rounded-lg border-springGreen flex h-8 w-full items-center justify-center gap-2 px-2 text-springGreen transition-colors hover:text-white hover:bg-springGreen md:w-fit"
              href="#Branding">
              Branding
            </a>
            <a className="retro-pointer border rounded-lg border-perfectPink flex h-8 w-full items-center justify-center gap-2 px-2 text-perfectPink transition-colors hover:text-white hover:bg-perfectPink md:w-fit"
              href="#Photography">
              Photography
            </a>
            {/* <a className="retro-pointer border rounded-lg border-calmPurple flex h-8 w-full items-center justify-center gap-2 px-2 text-calmPurple transition-colors hover:text-white hover:bg-calmPurple md:w-fit"
              href="#Animation">
              Animation
            </a> */}

            <a className="retro-pointer border rounded-lg border-calmPurple flex h-8 w-full items-center justify-center gap-2 px-2 text-calmPurple transition-colors hover:text-white hover:bg-calmPurple md:w-fit"
              href="#CreativeCoding">
              Creative Coding
            </a>
            {/* <a className="retro-pointer border rounded-lg border-calmPurple flex h-8 w-full items-center justify-center gap-2 px-2 text-calmPurple transition-colors hover:text-white hover:bg-calmPurple md:w-fit"
              href="#App">
              Analog Crafts
            </a> */}
            <a className="retro-pointer border rounded-lg border-perfectPink flex h-8 w-full items-center justify-center gap-2 px-2 text-perfectPink transition-colors hover:text-white hover:bg-perfectPink md:w-fit"
              href="#blender">
              3D
            </a>
          </div>


        </div>
      </div>

      <section title="works">

        <div title="Branding" className="bg-calmPurple" id="Branding">
          <h1 className={`font-estrella max-w-full lg:text-[13rem]  text-9xl font-medium pt-4 text-springGreen px-16`}>
            Branding
          </h1>
          {brandingProjects.map((project, index) =>
            <div key={index} >
              <ProjectCard variant="visual" {...project.project} />
            </div>
          )}
        </div>






        <div title="Coding" className="">
          {creativeCodingProjects.map((project, index) =>
            <div key={index} id={project.id}>
              <ProjectCard variant="bluePixel" {...project.project} />
            </div>
          )}
        </div>


        <div id="Photography" className="bg-perfectPink flex flex-col items-center gap-6  py-16 sm:items-center sm:text-center">
          <h1 className={`font-estrella max-w-full lg:text-[13rem] text-9xl  font-medium  text-sunnyYellow px-16`}>
            Photography
          </h1>
          <ImageCarusell imageData={photographs} borderColor="sunnyYellow"></ImageCarusell>

          <p className="md:w-xl self-center text-center w-full">
            Beim Fotographieren ist mir besonders der einsatz von Farben wichtig und das verzaubern des Alltäglichem
          </p>
        </div>

        <div title="3D" className="bg-calmPurple" id="blender">
          <ProjectCard variant="visual" {...blenderProject.project} />
        </div>



       {/*  <div id="Animation" className="bg-perfectPink flex flex-col items-center gap-6  py-16 sm:items-center sm:text-center">
          <h1 className={`font-estrella max-w-full lg:text-[13rem] text-9xl  font-medium  text-sunnyYellow px-16`}>
            Animation
          </h1>

          <div className="xl:w-4xl xl:px-0 w-full px-8">
            <VideoPlayer
              mediaData={blenderProject.project.mediaData}
              sound={blenderProject.project.sound}
              CardStyle={{
                rounded: "rounded-4xl",
                borderColor: "border-springGreen",
                bgColor: "bg-springGreen"
              }}
            ></VideoPlayer>
          </div>

          <p className="md:w-xl self-center text-center w-full">
            Beim Fotographieren ist mir besonders der einsatz von Farben wichtig und das verzaubern des Alltäglichem
          </p>
        </div> */}


      </section>

      <Footer></Footer>
    </main>

  );
}
