import Image from "next/image";
import { estrella } from '@/app/ui/fonts'
import ProjectCard from "@/components/ProjectCard/projectCard";
import BackgroundCanvas from "@/components/backgroundCanvas";
import Banner from "@/components/banner";
import Footer from "@/components/footer";

export default function Home() {

  const skills = ["Figma Prototyping", "UX/UI", "Component based development", "Java", "JavaScript", "HTML/CSS", "TailwindCss", "Vue.js", "Astro", " Solid.js", "React.js", "Flutter", "Interaction design", "Next.js", "Pjs.5", "Motion design", "MySQL", "Creative Coding", "Processing"]

  const myProjects = [
    {
      id: "WebDevelopment", project: {
        title: "Find-Your-University",
        videoSrc: "Projekte/Web/FYU/FYU.mp4",
        tags: ["Web Development", "Frontend Development", "Vue.js", "Node.js", "Responsive UI", "Component based development", "REST API Integration", "Motion Design"],
        projectTitle: "University Search Web Application",
        tdlr: ["Working in a small team, I was primarily responsible for frontend architecture and API integration. The application consumes and processes external API data to enable dynamic filtering and exploration of study programs.",
          "The user interface was first prototyped in Figma and then implemented using Vue.js with a modular, component-based architecture. Parent–child communication and application state were structured to maintain a scalable and maintainable frontend architecture."
        ],

        imageGallery: [],
        infoCards: [{
          src: "/Projekte/Web/FYU/Filter.webp",
          video: false,
          text: "Filtering and search functionality are handled through client-side data processing based on the retrieved API data, enabling fast interaction without repeated server requests."
        }, {
          src: "/Projekte/Web/FYU/Favorites.webp",
          video: false,
          text: "The application also integrates user authentication and server-side storage to persist user-specific preferences such as saved universities."
        },
        {
          src: "/Projekte/Web/FYU/Cards.webp",
          video: false,
          text: "A responsive, mobile-first design approach was used to ensure usability across desktop, tablet, and mobile devices."
        },
        ]
      }
    },
    {
      id: "App", project:
      {
        title: "Web2 Music Application",
        videoSrc: "/Projekte/Web/Cloud/CloudProgramming.mp4",
        tags: ["Web Development", "TailwindCSS", "Solid.js", "Astro", "SQLite", "Fluid design", "Component based development", "Data architecture"],

        projectTitle: "Full-Stack Web Application with Hybrid Rendering",
        tdlr: ["This project explored full-stack web application architecture using Astro as the core framework, combining server-side rendering with client-side interactivity through Solid.js.",
          "The user interface was built with TailwindCSS following a mobile-first and fully responsive design approach inspired by the Spotify interface. The primary focus was not on visual uniqueness but on developing a reusable, component-based design system."],
        imageGallery: [],
        infoCards: [
          {
            src: "/Projekte/Web/Cloud/Add_To_Playlist.webp",
            video: false,
            text: "Designed a relational database schema in SQLite, defining structured entity relationships with primary and foreign keys. Contributed to the data modeling and frontend integration, while database setup was handled by a team member."
          },
          {
            src: "/Projekte/Web/Cloud/Responsive.webp",
            video: false,
            text: "Architected dynamic page templates that retrieve and render backend-stored content via UUID-based routing. This enabled scalable content management while maintaining efficient rendering performance."
          },
        ]
      }
    },
    {
      id: "CreativeCoding", project:
      {
        title: "Generative Animation",
        videoSrc: "/Projekte/Coding/Salamander/Salamander.mp4",
        sound: false,
        tags: ["Creative Coding", "Pjs.5", "JavaScript", "Linear Algebra", "Processing", "Flocking Algorithms", "Inverse Kinematics", "Processing"],
        projectTitle: "Procedural Animation and Behaviour Simulation",
        tdlr: ["This project focuses on combining mathematical modelling, procedural generation, and behavioural algorithms to create a small interactive ecosystem of salamanders. Each salamander is created using a chain of connected body segments defined through distance constraints and linear algebra.",
          "The system is implemented using an object-oriented architecture with JavaScript classes to manage entity behaviour, animation logic, and environmental interaction."
        ],
        imageGallery: [],
        infoCards: [{
          src: "/Projekte/Coding/Salamander/Body.mp4",
          video: true,
          text: "The body shape emerges from varying segment radii, allowing the creatures to be procedurally generated rather than manually designed. "
        },
        {
          src: "/Projekte/Coding/Salamander/Fish.mp4",
          video: true,
          text: "Movement is simulated through simple flocking behaviours, enabling the salamanders to navigate their environment while searching for berries and avoiding obstacles such as leaves and other creatures. This creates an emergent sense of life similar to fish moving within a pond."
        }, {
          src: "/Projekte/Coding/Salamander/SBody.mp4",
          video: true,
          text: "Leg movement is generated using an inverse kinematics approach based on the FABRIK algorithm, allowing the limbs to dynamically adjust to the body motion."
        }]
      }
    },

    {
      id: "", project:
      {
        title: "Interactive Lofi Apartment",
        videoSrc: "/Projekte/Web/DreamingPlants/Videos/DreamingPlantsTrailer.mp4",
        tags: ["Web Design", "JavaScript", "CreateJS", "SunCalc", "Adobe Animate", "HTML5 Canvas", "Motion Design"],
        projectTitle: "Interactive Web Experience with Dynamic Animations",
        tdlr: ["Dreaming Plants is an interactive web experience designed as a relaxing second-screen environment for studying or unwinding. The application presents a hand-drawn apartment scene where animated elements create a calm, living atmosphere and allow for small user interactions.",
          "The environment combines passive ambient animations with interactive elements. Objects within the room react to user input, such as a computer that launches a built-in Pomodoro timer for focused study sessions. Randomized animation delays and event-driven interactions help simulate a natural, dynamic environment.",
        ],
        imageGallery: ["/Projekte/Web/DreamingPlants/Videos/Timer.webp", "/Projekte/Web/DreamingPlants/Videos/Night.jpg", "/Projekte/Web/DreamingPlants/Videos/Day.jpg"],
        infoCards: [{
          src: "/Projekte/Web/DreamingPlants/Videos/PageAnimation.mp4",
          video: true,
          text: "This project explores how web technologies can be used to create interactive, game-like browser experiences that blend animation, environmental simulation, and user interaction"

        }, {
          src: "/Projekte/Web/DreamingPlants/Videos/Sunset-Sunrise.mp4",
          video: true,
          text: "A key feature of the project is a dynamic lighting system based on the user's real-world time of day. Using the SunCalc library together with browser geolocation, the application calculates solar positions and adjusts the scene lighting accordingly. Five different lighting states simulate the transition from midnight to midday, including sunrise and sunset phases, creating an immersive ambient effect."
        },
        {
          src: "/Projekte/Web/DreamingPlants/Videos/PlattenSpieler.mp4",
          video: true,
          text: "All animations were created in Adobe Animate and exported as HTML5 canvas objects. JavaScript and CreateJS were used to control animation timing, trigger mouse events, and manage dynamic scene behaviour."
        }
        ]
      }
    },

    {
      id: "", project:
      {
        title: "Flutter Art Archive",
        videoSrc: "/Projekte/App/Flutter_ArtProject_Trailer.mp4",
        sound: false,
        tags: ["App Development", "Flutter", "Firebase", "Cross Plattform Application", "Material Design"],

        projectTitle: "Mobile Application for Artists to Manage and Archive Artworks",
        tdlr: ["This project explored Flutter’s widget-based architecture through the development of a mobile application that allows artists to securely document and manage their artworks. The user interface was designed using Google's Material Design component system and implemented with Flutter’s widget structure.",
          "The application focuses on a clean, component-driven UI architecture and responsive interaction patterns typical for modern mobile applications.",
          "The application implements full CRUD functionality for artwork records using Firebase, enabling a simple but functional archive system."],
        imageGallery: [],
        infoCards: [{
          src: "/Projekte/App/Screen1.jpg",
          video: false,
          text: "The main technical challenge of the project was understanding Flutter’s widget hierarchy and establishing efficient communication between parent and child widgets while maintaining a modular UI structure."


        }, {
          src: "/Projekte/App/Screen2.jpg",
          video: false,
          text: "Developed in a two-person team. I was primarily responsible for UI architecture, widget implementation, and backend integration, while also contributing to the data structure design. The Firebase backend setup was implemented by my teammate."


        }]
      }
    },


    {
      id: "UX/UI", project:
      {
        title: "Website Redesign",
        videoSrc: "/Projekte/Web/Anyway/Trailer_Anyway.mp4",
        tags: ["Web Design", "UI Design", "Figma", "WordPress", "php", "Bricks", "Responsive Design", "Information Architecture", "Motion Design"],
        projectTitle: "NGO Website Design and Development",

        tdlr: ["This project involved the redesign and development of the website for the youth center anyway e.V. following a new branding initiative. The goal was to translate the updated visual identity into a modern, accessible website while restructuring a large amount of existing content."
        ], imageGallery: ["/Projekte/Web/Anyway/Startpage.jpg", "/Projekte/Web/Anyway/Spenden.jpg", "/Projekte/Web/Anyway/Tin.jpg"],
        infoCards: [
          {
            src: "/Projekte/Web/Anyway/Sinus.jpg",
            video: false,
            text: "Extensive user and stakeholder analysis helped identify the needs of young participants, sponsors, and government officials."
          },{
            src: "/Projekte/Web/Anyway/StartpageFlow.png",
            video: false,
            text: "Research into NGO web design and sponsorship acquisition strategies helped define the information architecture and structure of the new homepage."
          },
          {
            src: "/Projekte/Web/Anyway/Grid.png",
            video: false,
            text: "An atomic design system helped create a fluid and consistent design that could be seamlessly translated into code."
          },{
            src: "/Projekte/Web/Anyway/Startpage.mov",
            video: false,
            text: "The homepage"
          },
          {
            src: "/Projekte/Web/Anyway/Spaces.jpg",
            video: false,
            text: "The youth center's activities each have their own dedicated pages, featuring a responsive color-coding system that highlights different events, activities, and key participant groups."
          },{
            src: "/Projekte/Web/Anyway/Spaces.mov",
            video: false,
            text: "AnySpaces can be accessed through both the navigation bar and the homepage."
          },
          {
            src: "/Projekte/Web/Anyway/Kalender.jpg",
            video: false,
            text: "A calendar was implemented to provide a quick and clear overview of all activities offered by anyway e.V."
          },
          {
            src: "/Projekte/Web/Anyway/Kalender.mov",
            video: false,
            text: "Additional interface elements such as countdowns were introduced to highlight upcoming events and help users plan participation."
          },
          
          {
            src: "/Projekte/Web/Anyway/Wir.jpg",
            video: false,
            text: "The website was implemented using WordPress with the Bricks builder to allow the organization to manage and update content independently within a familiar CMS environment."
          }
        ]
      }
    }, {
      id: "Brand", project:
      {
        title: "Cross Media Campaign",
        videoSrc: "/Projekte/UX/OC/OC_Trailer.mp4",
        tags: ["UX Research", "Design Thinking Process", "Expert Interviews", "Prototyping", "User Analysis", "Cross Media", "Targeted Marketing", "Motion Design"],
        projectTitle: "Ocean Guard - Cross Media Campaign with focus on illustration, user experience research and prototyping",

        tdlr: ["Ocean Guard is a fictional campaign meant to motivate people to consume less fish. The focus was on researching how people can be motivated to reduce their consumption, and then apply this knowledge to create a multimedia campaign.",
        ], imageGallery: ["/Projekte/UX/OC/Poster.png","/Projekte/UX/OC/App2.webp", "/Projekte/UX/OC/App.webp"],
        infoCards: [{
          src: "/Projekte/UX/OC/TrendAnalyse.jpg",
          video: false,
          text: "Using 8 different Methods we created a deep analyiss of the current state of the problem and possible solutions which helpt us to formulate project leading problem and vision statements"
        },
        {
          src: "/Projekte/UX/OC/Personas_Johanna.jpg",
          video: false,
          text: "User research helpt us define out core audience, and therefore create a targeted approch which would make the campain attracive and doable for the target audience."
        },{
          src: "/Projekte/UX/OC/Umfrage1.jpg",
          video: false,
          text: "An Interview with an Expert at follow food (former follow fish), and a Target audience survery helped us identify why people eat or dont eat fish and how different approaches to increase conscious consumption choices are recived."
        },{
          src: "/Projekte/UX/OC/SchwarzValues.jpg",
          video: false,
          text: "We created four different characters, based on swarz theory of universal human values, to group our target audience into micro target groups. We designed an online quizz which helped Users to find their Ocean Guard Hero based on their circumstance and life values."
        },{
          src: "/Projekte/UX/OC/Challenges.jpg",
          video: false,
          text: "24 Unique challenges helped offer each User opportunities to bring change into their consumption habbits."
        },
        {
          src: "/Projekte/UX/OC/Website.jpg",
          video: false,
          text: "We created a protoype for an ocean guard app which would allowe users to take the quizz, get in contact with other ocean guards, start and finish challenges and read up on targeted information."
        },
        {
          src: "/Projekte/UX/OC/Styleguide.jpg",
          video: false,
          text: "By creating a flexible design system based on an atomic design approach we were able to create a unique brand identiy, representable on every medium."
        },
        ]

      }
    },
    /*{
      id: "3D", project:
      {
        title: "3D Modelling",
        videoSrc: "/Projekte/3D/Kyra_Trailer.mp4",
        tags: ["3D Design", "Blender", "After Effects", "Motion Design"],

        projectTitle: "KYARA is a Blender 3D model based on dystopian concept design",
        tdlr: ["This is an exploration of Blender as a 3D modelling platform. The Model was created based on a unique concept art for this project. Blender was used to sculpt the model, creating a minimal topography. Adobe Substance painter was used to color the model. Different Scenes were created in Blender with unique camera movement, lighting, and background sets. Finally, a cinematic trailer was created with After Effects.",
        ], imageGallery: ["/Projekte/3D/Konzeptart.webp", "/Projekte/3D/KonzeptMaske.webp", "/Projekte/3D/Maske.webp"],
        infoCards: []

      }
    }*/

  ]

  return (
    <main className="relative flex flex-col justify-center font-sans bg-white dark:bg-black xl:px-20">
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
        <div id="Dev" title="my work overview" className="flex w-screen flex-col items-start gap-6 s:justify-between py-4 px-16 bg-white dark:bg-black s:items-start">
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

      <Footer></Footer>
    </main>
    
  );
}
