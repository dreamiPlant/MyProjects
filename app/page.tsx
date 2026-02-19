import Image from "next/image";
import { estrella } from '@/app/ui/fonts'
import ProjectCard from "@/components/projectCard";

export default function Home() {
  return (
    <div className="flex flex-col justify-center font-sans">
      <main className="flex w-full min-h-screen flex-col items-center  gap-6 s:justify-between py-32 px-16 bg-white dark:bg-black s:items-start">
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className={`${estrella.className} max-w-full text-9xl font-semibold text-hotBlue dark:text-hotBlue`}>
            Digital Design
          </h1>
        </div>
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <a
            className="retro-pointer flex h-12 w-full items-center justify-center gap-2 rounded-full px-5 text-hotBlue transition-colors hover:text-foreground dark:hover:text-foreground md:w-[158px]"
            href=""
            target="_blank"
            rel="noopener noreferrer"
          >
            /Development
          </a>
          <a
            className="retro-pointer flex h-12 w-full items-center justify-center gap-2 rounded-full px-5 text-hotBlue transition-colors hover:text-foreground dark:hover:text-foreground md:w-[158px]"
            href=""
            target="_blank"
            rel="noopener noreferrer"
          >
            /Design
          </a>

        </div>
      </main>

      <section title="my work overview" className="flex w-full flex-col items-start gap-6 s:justify-between py-4 px-16 bg-white dark:bg-black s:items-start">
        <h1 className={`${estrella.className} max-w-full text-9xl font-semibold text-hotBlue dark:text-hotBlue`}>
          my Work
        </h1>

        <div className=" flex w-md flex-wrap gap-4">
          <a className="retro-pointer border border-hotBlue flex h-8 w-full items-center justify-center gap-2 px-2 text-hotBlue transition-colors hover:text-white hover:bg-hotBlue md:w-fit"
            href=""
            target="_blank"
            rel="noopener noreferrer"
          >
            Coding
          </a>
          <a className="retro-pointer border border-hotBlue flex h-8 w-full items-center justify-center gap-2 px-2 text-hotBlue transition-colors hover:text-white hover:bg-hotBlue md:w-fit"
            href=""
            target="_blank"
            rel="noopener noreferrer"
          >
            App design
          </a>
          <a className="retro-pointer border border-hotBlue flex h-8 w-full items-center justify-center gap-2 px-2 text-hotBlue transition-colors hover:text-white hover:bg-hotBlue md:w-fit"
            href=""
            target="_blank"
            rel="noopener noreferrer"
          >
            Web design
          </a>
          <a className="retro-pointer border border-hotBlue flex h-8 w-full items-center justify-center gap-2 px-2 text-hotBlue transition-colors hover:text-white hover:bg-hotBlue md:w-fit"
            href=""
            target="_blank"
            rel="noopener noreferrer"
          >
            UI / UX
          </a>
          <a className="retro-pointer border border-hotBlue flex h-8 w-full items-center justify-center gap-2 px-2 text-hotBlue transition-colors hover:text-white hover:bg-hotBlue md:w-fit"
            href=""
            target="_blank"
            rel="noopener noreferrer"
          >
            Branding
          </a>
          <a className="retro-pointer border border-hotBlue flex h-8 w-full items-center justify-center gap-2 px-2 text-hotBlue transition-colors hover:text-white hover:bg-hotBlue md:w-fit"
            href=""
            target="_blank"
            rel="noopener noreferrer"
          >
            3D
          </a>
        </div>


      </section>

      {/* Creative Coding */}

      <ProjectCard
        title="Uni-search Website"
        videoSrc="Projekte/Web/FYU/FYU.mp4"
        tags={["Web Design", "Vue.js", "Node.js", "Frontend design", "Component based development", "API Integration"]}

        projectTitle="University search Web Project to utilities Vue.js and train API integration "
        tdlr="The Studiensuche API from the BUND is used to map information of all German Universities and courses to allow for a comprehensive search tool. 
The Prototype was built with Figma, allowing for a fast tracked frontend design. 
Universities can be liked, a status which is temporarily saved on the server. 
Vue.js is used to build a component based architecture with sensible child parent communication. "
        imageGallery={[]}
        infoCards={[{
          src: "/Projekte/Web/FYU/Filter.jpg",
          text: "Filters were used to on the mapped out information from the API."
        },
        {
          src: "/Projekte/Web/FYU/Cards.jpg",
          text: "A fluid design was implemented to allow for great usability on all devices."
        },
        ]}
      />
      <ProjectCard
        title="Interactive Lofi Apartment"
        videoSrc="/Projekte/Web/DreamingPlants/Videos/DreamingPlantsTrailer.mp4"
        tags={["Web Design", "JavaScript", "Web Animation", "Geolocation Data use", "Create Js" ]}


        projectTitle="Dreaming Plants is an interactive website experience to relax or study along to. "
        tdlr="The website shows a room in a hand drawn design, several items here either display random passive animation to create a live atmosphere or allow for minimal interaction. Such as the computer which enables the user to deploy a pomodoro timer for focused studying. The lighting in the room and outside the window changes based on solar data of the user's location to create immersion."
        imageGallery={["/Projekte/Web/DreamingPlants/Videos/Plattenspieler.mp4", "/Projekte/Web/DreamingPlants/Videos/Timer.mp4"]}
        infoCards={[{
          src: "/Projekte/Web/DreamingPlants/Videos/Sunset-Sunrise.mp4",
          text: "Using the suncalc library and the user's geolocation the light situation of the user can be calculated. The Website uses 5 distinct light circles from midnight to midday, creating a smooth transition through sunset and sunrise. "
        },
        {
          src: "/Projekte/Web/DreamingPlants/Videos/Sunset-Sunrise",
          text: "The animations were created with Adobe Animate, rendering as HTML5 objects. Applying CreateJS for dynamic responses, random delays for passive movements and mouseOver events for actives allowed the page to react to user interaction as well as to showcase passive natural animations."
        }
        ]}
      />
      <ProjectCard
        title="Web2 Music Application"
        videoSrc="/Projekte/Web/Cloud/CloudProgramming.mp4"
        tags={["Web Design", "Tailwindcss", "Figma Prototyping", "Component based development", "SQLite", "Data architecture", "Astro", "Solid.js" ]}

        projectTitle="Webdesign exploration on both front and backend"
        tdlr="Tailwindcss is used to create a fully responsive and mobile first user interface based on the Spotify interface. A concept for the data storage logic was created and implemented using SQLlite. The use of the Astro framework in combination with solid.js allowed for a smooth combination of both user side rendering upon interaction and a client-side base to ensure quick and memory efficient rendering. "
        imageGallery={["/Projekte/Web/Cloud/UUID_1.png", "/Projekte/Web/Cloud/UUID_2.png"]}
        infoCards={[]}
      />

      {/* Anyway */}

      {/* Flutter App */}

      {/* UX/UI */}

      {/* Project 2 */}

      {/* 3D */}

      {/* Animation */}


    </div>
  );
}
