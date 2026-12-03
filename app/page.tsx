import Image from "next/image";
import { estrella } from '@/app/ui/fonts'
import ProjectCard from "@/components/ProjectCard/projectCard";
import Link from "next/link";
import BackgroundCanvas from "@/components/backgroundCanvas";
import Banner from "@/components/banner";
import Footer from "@/components/footer";
import { codingProjects } from "./data/projects";
import Heart from "@/components/heart";

export default function Home() {

  const skills = ["Figma Prototyping", "UX/UI", "Component based development", "Java", "JavaScript", "HTML/CSS", "TailwindCss", "Vue.js", "Astro", " Solid.js", "React.js", "Flutter", "Interaction design", "Next.js", "Pjs.5", "Motion design", "MySQL", "Creative Coding", "Processing"]

  return (
    <main className="relative flex flex-col justify-center font-sans bg-white dark:bg-black xl:px-20">
     
     <Link href="/visual-design" className={`z-50 absolute top-4 right-4 top-2 retro-pointer border flex h-8 w-full border-perfectPink items-center justify-center gap-2 px-4 text-perfectPink rounded-2xl transition-colors hover:text-white hover:bg-perfectPink md:w-fit`}>
               {`Visual Design ->`}
    </Link>
     
      <div className="relative z-10 flex w-full min-h-screen flex-col items-center lg:justify-center gap-6 py-32 px-16">
        <div className=" flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className={`${estrella.className} max-w-full lg:text-[13rem] text-9xl font-semibold text-hotBlue dark:text-hotBlue`}>
            Digital Dev
          </h1>
        </div>
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <a
            className="retro-pointer flex h-12 w-full items-center justify-center gap-2 rounded-full px-5 text-hotBlue transition-colors hover:text-foreground dark:hover:text-foreground md:w-[158px]"
            href="#WebDevelopment"
          >
            /Development
          </a>
          <a
            className="retro-pointer flex h-12 w-full items-center justify-center gap-2 rounded-full px-5 text-hotBlue transition-colors hover:text-foreground dark:hover:text-foreground md:w-[158px]"
            href="#UX/UI"
          >
            /UI+UX Design
          </a>

        </div>
        <div title="banner" className="absolute bottom-4">
          <Banner skills={skills}></Banner>
        </div>
      </div>

      <section title="works">
        <div id="Dev" title="my work overview" className="flex w-full flex-col items-start gap-6 s:justify-between py-4 px-16 bg-white dark:bg-black s:items-start">
          <h1 className={`${estrella.className} max-w-full text-9xl font-semibold text-hotBlue dark:text-hotBlue`}>
            my Work
          </h1>

          <div className=" flex flex-wrap gap-4">
            <a className="retro-pointer border border-hotBlue flex h-8 w-full items-center justify-center gap-2 px-2 text-hotBlue transition-colors hover:text-white hover:bg-hotBlue md:w-fit"
              href="#CreativeCoding">
              Creative Coding
            </a>
            <a className="retro-pointer border border-hotBlue flex h-8 w-full items-center justify-center gap-2 px-2 text-hotBlue transition-colors hover:text-white hover:bg-hotBlue md:w-fit"
              href="#App">
              Application Design
            </a>
            <a className="retro-pointer border border-hotBlue flex h-8 w-full items-center justify-center gap-2 px-2 text-hotBlue transition-colors hover:text-white hover:bg-hotBlue md:w-fit"
              href="#WebDevelopment">
              Web Development
            </a>
            <a className="retro-pointer border border-hotBlue flex h-8 w-full items-center justify-center gap-2 px-2 text-hotBlue transition-colors hover:text-white hover:bg-hotBlue md:w-fit"
              href="#UX/UI">
              UI / UX
            </a>
          </div>


        </div>


        {codingProjects.map((project, index) =>
          <div key={index} id={project.id}>
            <ProjectCard {...project.project} />
          </div>
        )}

        <div className="flex h-md py-16 flex flex-col gap-8 w-full min-h-screen flex-col items-center lg:justify-center gap-6 py-32 px-16">

          <Heart></Heart>
          <Link href="/visual-design" className={`z-50 retro-pointer border flex h-8 w-full border-perfectPink items-center justify-center gap-2 px-4 text-perfectPink rounded-2xl transition-colors hover:text-white hover:bg-perfectPink md:w-fit`}>
               {`Visual Design ->`}
    </Link>
        </div>
      </section>

      {/* <div className="absolute z-0 top-0">
          <BackgroundCanvas/>
      </div>  */}

      <Footer></Footer>
    </main>
    
  );
}
