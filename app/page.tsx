import Image from "next/image";
import { estrella } from '@/app/ui/fonts'
import ProjectCard from "@/components/projectCard";
import BackgroundCanvas from "@/components/backgroundCanvas";
import Banner from "@/components/banner";

export default function Home() {

  const skills = ["Figma Prototyping", "UX/UI", "Component based development", "Java", "JavaScript", "HTML/CSS", "TailwindCss", "Vue.js", "Astro", " Solid.js", "React.js", "Flutter", "Interaction design", "Next.js", "Pjs.5", "Motion design", "Creative Coding", "Processing"]

  const myProjects = [
    {
      id: "Web", project: {
        title: "Uni-search Website",
        videoSrc: "Projekte/Web/FYU/FYU.mp4",
        tags: ["Web Design", "Vue.js", "Node.js", "Frontend design", "Component based development", "API Integration"],
        projectTitle: "University search Web Project to utilities Vue.js and train API integration",
        tdlr: "The Studiensuche API from the BUND is used to map information of all German Universities and courses to allow for a comprehensive search tool. The Prototype was built with Figma, allowing for a fast tracked frontend design. Universities can be liked, a status which is temporarily saved on the server. Vue.js is used to build a component based architecture with sensible child parent communication.",
        imageGallery: ["/Projekte/Web/FYU/Favorites.webp"],
        infoCards: [{
          src: "/Projekte/Web/FYU/Filter.webp",
          video: false,
          text: "Filters were used to on the mapped out information from the API."
        },
        {
          src: "/Projekte/Web/FYU/Cards.webp",
          video: false,
          text: "A fluid design was implemented to allow for great usability on all devices."
        },
        ]
      }
    },
    {
      id: "Web", project:
      {
        title: "Interactive Lofi Apartment",
        videoSrc: "/Projekte/Web/DreamingPlants/Videos/DreamingPlantsTrailer.mp4",
        tags: ["Web Design", "JavaScript", "Web Animation", "Geolocation Data use", "Create Js", "Motion design"],
        projectTitle: "Dreaming Plants is an interactive website experience to relax or study along to.",
        tdlr: "The website shows a room in a hand drawn design, several items here either display random passive animation to create a live atmosphere or allow for minimal interaction. Such as the computer which enables the user to deploy a pomodoro timer for focused studying. The lighting in the room and outside the window changes based on solar data of the user's location to create immersion.",
        imageGallery: [],
        infoCards: [{
          src: "/Projekte/Web/DreamingPlants/Videos/Sunset-Sunrise.mp4",
          video: true,
          text: "Using the suncalc library and the user's geolocation the light situation of the user can be calculated. The Website uses 5 distinct light circles from midnight to midday, creating a smooth transition through sunset and sunrise. "
        },
        {
          src: "/Projekte/Web/DreamingPlants/Videos/Plattenspieler.mp4",
          video: true,
          text: "The animations were created with Adobe Animate, rendering as HTML5 objects. Applying CreateJS for dynamic responses, random delays for passive movements and mouseOver events for actives allowed the page to react to user interaction as well as to showcase passive natural animations."
        }
        ]
      }
    },
    {
      id: "App", project:
      {
        title: "Web2 Music Application",
        videoSrc: "/Projekte/Web/Cloud/CloudProgramming.mp4",
        tags: ["Web Design", "Tailwindcss", "Figma Prototyping", "Component based development", "SQLite", "Data architecture", "Astro", "Solid.js"],

        projectTitle: "Webdesign exploration on both front and backend",
        tdlr: "Tailwindcss is used to create a fully responsive and mobile first user interface based on the Spotify interface. A concept for the data storage logic was created and implemented using SQLlite. The use of the Astro framework in combination with solid.js allowed for a smooth combination of both user side rendering upon interaction and a client-side base to ensure quick and memory efficient rendering.",
        imageGallery: [],
        infoCards: []
      }
    },
    {
      id: "App", project:
      {
        title: "Flutter Art Archive",
        videoSrc: "/Projekte/App/Flutter_ArtProject_Trailer.mp4",
        sound: false,
        tags: ["App Development", "Flutter", "Widgetbased Design", "Firebase", "Cross Plattform Application"],

        projectTitle: "Flutter Application for artist to record produced artworks safely.",
        tdlr: "This project is an exploration of flutters widget-based approach. A basic backend was implemented using firebase. Material ui components were used for an easy frontend design. The main challenges were to understand and facilitate flutters widget-based approach and to create a smooth communication between child and parent widgets.",
        imageGallery: [],
        infoCards: []
      }
    },
    {
      id: "Coding", project:
      {
        title: "Generative Animation",
        videoSrc: "/Projekte/Coding/Salamander/Salamander.mp4",
        sound: false,
        tags: ["Coding", "Pjs.5", "JavaScript", "LinearAlgebra", "Creative Coding", "Processing"],
        projectTitle: "Small game with procedurally generated Salamanders",
        tdlr: "Linear algebra is used to procedurally generate these little salamanders and let them wander around on scream. They search and collect berries while trying to avoid other salamanders and leaves. Pixel graphics are added via a ray tracing algorithm.",
        imageGallery: [],
        infoCards: [{
          src: "/Projekte/Coding/Salamander/Body.mp4",
          video: true,
          text: "A chain of segments is created using distance restraints and linear algebra. The shape of the body is defined by the radius size of the individual segments. "
        },
        {
          src: "/Projekte/Coding/Salamander/Fish.mp4",
          video: true,
          text: "With basic flocking algorithms, a notion of liveliness can be added to create a simple example of fish swimming in a pond. "
        }, {
          src: "/Projekte/Coding/Salamander/SBody.mp4",
          video: true,
          text: "Legs are added to the body using a type of inverse kinematics (FABRIC). "
        }]
      }
    },
    {
      id: "Brand", project:
      {
        title: "Cross Media Campaign",
        videoSrc: "/Projekte/UX/OC/OC_Trailer.mp4",
        tags: ["Web Design", "JavaScript", "Web Animation", "Geolocation Data use", "Create Js", "Motion design"],
        projectTitle: "Group Project with individual focus on Illustration, Consumer research and Prototyping",

        tdlr: "Ocean Guard is a fictional campaign meant to motivate people to consume less fish. The focus was on researching how people can be motivated to reduce their consumption, and then apply this knowledge to create a multimedia campaign.",
        imageGallery: ["/Projekte/UX/OC/App2.webp"],
        infoCards: [{
          src: "/Projekte/UX/OC/Types.webp",
          video: false,
          text: "Personality groups were created to add a feeling of belonging as well as recommend steps which are  crafted for the respective group. Challenges are recommended which correspond to the user's current position regarding fish eating. This was based on extensive user research."
        },
        {
          src: "/Projekte/UX/OC/Prototyp.webp",
          video: false,
          text: "An app prototype was design using Figma to show how the personality types can be accesses by the consumer."
        },
        {
          src: "/Projekte/UX/OC/App.webp",
          video: false,
          text: "Illustrations were created for the individual personality types to create a Mascot effect as well as a unique brand personality. "
        }
        ]

      }
    },
    { id: "Brand", project: 
      { title: "Youth Center Webdesign",
        videoSrc: "/Projekte/Web/Anyway/Trailer_Anyway.mp4",
        tags: ["Bricks" , "Web design" , "Figma prototyping" ,  "Mobile first" , "Responsive design" , "php" , "WordPress" , "NGO Webdesign" , "Motion design" ],
        projectTitle: "Design and development of a website for the anyway youth center after a rebranding.",

        tdlr: "Working together with the anyway e.v. their website was redesigned and later developed using WordPress and Bricks. The environment was chosen based on the wished of the anyway team to allow content management on a familiar platform. The challenge of the design was to apply the new branding guidelines to old information pages and to develop a new homepage and calendar page.", 
        imageGallery: ["/Projekte/Web/Anyway/Startpage.jpg","/Projekte/Web/Anyway/Spenden.jpg","/Projekte/Web/Anyway/Timeline.jpg","/Projekte/Web/Anyway/Tin.jpg"],
        infoCards: [
        {
          src: "/Projekte/Web/Anyway/Sinus.jpg",
          video: false,
          text: "The old website was analysed and restructured into a more accessible and coherent setup, which was translated into a nested navigation bar. Conflicting user groups, such as sponsors for the organisation as well as the youths who partake in anyway’s activities, had to be analysed to create a design which works for everyone. "
        },
        {
          src: "/Projekte/Web/Anyway/Spaces.jpg",
          video: false,
          text:"A big focus was on the promotion of the different acitivy groups anyway offers as well as the repecitve events by those groups. "
        },
        {
          src: "/Projekte/Web/Anyway/Kalender.jpg",
          video: false,
          text:"Events are displayed with color coding for the respective activities and a focus on images as well as the weekday when the event takes place. "
        },
        {
          src: "/Projekte/Web/Anyway/Activities.jpg",
          video: false,
          text:"Countdowns are used to create a sense of time in the users and allow for better planing. They also create a sense of urgency for upcoming events.   "
        },
        {
          src: "/Projekte/Web/Anyway/Wir.jpg",
          video: false,
          text:"It was also important to highlight calls to action such as dontation options or engagement with information / coursese. "
        }
        ]}
    },
    {
      id: "3D", project:
      {
        title: "3D Modelling",
        videoSrc: "/Projekte/3D/Kyra_Trailer.mp4",
        tags: ["3D Design", "Blender", "After Effects", "Motion Design"],

        projectTitle: "KYARA is a Blender 3D model based on dystopian concept design",
        tdlr: "This is an exploration of Blender as a 3D modelling platform. The Model was created based on a unique concept art for this project. Blender was used to sculpt the model, creating a minimal topography. Adobe Substance painter was used to color the model. Different Scenes were created in Blender with unique camera movement, lighting, and background sets. Finally, a cinematic trailer was created with After Effects.",
        imageGallery: ["/Projekte/3D/Konzeptart.webp","/Projekte/3D/KonzeptMaske.webp","/Projekte/3D/Maske.webp"],
        infoCards: []

      }
    }
  ]

  return (
    <main className="relative flex flex-col justify-center font-sans bg-white dark:bg-black xl:px-20">
      <div className="relative z-10 flex w-full min-h-screen flex-col items-center lg:justify-center gap-6 py-32 px-16">
        <div className=" flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className={`${estrella.className} max-w-full lg:text-[13rem] text-9xl font-semibold text-hotBlue dark:text-hotBlue`}>
            Digital Design
          </h1>
        </div>
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <a
            className="retro-pointer flex h-12 w-full items-center justify-center gap-2 rounded-full px-5 text-hotBlue transition-colors hover:text-foreground dark:hover:text-foreground md:w-[158px]"
            href="#Web"
          >
            /Development
          </a>
          <a
            className="retro-pointer flex h-12 w-full items-center justify-center gap-2 rounded-full px-5 text-hotBlue transition-colors hover:text-foreground dark:hover:text-foreground md:w-[158px]"
            href="#Brand"
          >
            /Design
          </a>

        </div>
        <div title="banner" className="absolute bottom-4">
          <Banner skills={skills}></Banner>
        </div>
      </div>

      <section title="works">
        <div id="Dev" title="my work overview" className="flex w-screen flex-col items-start gap-6 s:justify-between py-4 px-16 bg-white dark:bg-black s:items-start">
          <h1 className={`${estrella.className} max-w-full text-9xl font-semibold text-hotBlue dark:text-hotBlue`}>
            my Work
          </h1>

          <div className=" flex flex-wrap gap-4">
            <a className="retro-pointer border border-hotBlue flex h-8 w-full items-center justify-center gap-2 px-2 text-hotBlue transition-colors hover:text-white hover:bg-hotBlue md:w-fit"
              href="#Coding">
              Coding
            </a>
            <a className="retro-pointer border border-hotBlue flex h-8 w-full items-center justify-center gap-2 px-2 text-hotBlue transition-colors hover:text-white hover:bg-hotBlue md:w-fit"
              href="#App">
              App design
            </a>
            <a className="retro-pointer border border-hotBlue flex h-8 w-full items-center justify-center gap-2 px-2 text-hotBlue transition-colors hover:text-white hover:bg-hotBlue md:w-fit"
              href="#Web">
              Web design
            </a>
            <a className="retro-pointer border border-hotBlue flex h-8 w-full items-center justify-center gap-2 px-2 text-hotBlue transition-colors hover:text-white hover:bg-hotBlue md:w-fit"
              href="#Brand">
              UI / UX
            </a>
            <a className="retro-pointer border border-hotBlue flex h-8 w-full items-center justify-center gap-2 px-2 text-hotBlue transition-colors hover:text-white hover:bg-hotBlue md:w-fit"
              href="#Brand">
              Branding
            </a>
            <a className="retro-pointer border border-hotBlue flex h-8 w-full items-center justify-center gap-2 px-2 text-hotBlue transition-colors hover:text-white hover:bg-hotBlue md:w-fit"
              href="#3D">
              3D
            </a>
          </div>


        </div>


        {/* Creative Coding */}

        {myProjects.map((project, index) =>
          <div key={index} id={project.id}>
            <ProjectCard {...project.project} />
          </div>
        )}



      </section>

      {/* <div className="absolute z-0 top-0">
          <BackgroundCanvas/>
      </div>  */}

    </main>
  );
}
