import Image from "next/image";
import { estrella } from '@/app/ui/fonts'
import ProjectCard from "@/components/ProjectCard/projectCard";
import BackgroundCanvas from "@/components/backgroundCanvas";
import Banner from "@/components/banner";
import Footer from "@/components/footer";
import Heart from "@/components/heart"
import ImageCarusell from "@/components/ProjectCard/imageCarusell"; 


///Visual Design Page 

export default function Home() {

  const skills = ["Colors","Movement","Creativity","3D","Painted","Fotography","Animation","Art"]

  const myProjects = [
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
    {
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
    }

  ]

  return (
    <main className="relative flex flex-col justify-center font-sans bg-white dark:bg-black xl:px-20">
      <div className="relative z-10 flex w-full min-h-screen flex-col items-center lg:justify-center gap-6 py-32 px-16">
        <Heart></Heart>
        <div className=" flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className={`font-estrella max-w-full lg:text-[13rem] text-9xl font-medium text-perfectPink dark:text-perfectPink`}>
            Visual Design
          </h1>
        </div>
        <div title="banner" className="absolute bottom-4">
          <Banner skills={skills}></Banner>
        </div>
      </div>

      <section title="works">
        <div id="" title="my work overview" className="flex w-screen flex-col items-start gap-6 s:justify-between py-4 px-16 bg-white dark:bg-black s:items-start">
          <h1 className={`font-estrella max-w-full text-9xl font-semibold text-sunnyYellow dark:text-sunnyYellow`}>
            my Work
          </h1>

          <div className=" flex flex-wrap gap-4">
            <a className="retro-pointer border rounded-lg border-calmPurple flex h-8 w-full items-center justify-center gap-2 px-2 text-calmPurple transition-colors hover:text-white hover:bg-calmPurple md:w-fit"
              href="#CreativeCoding">
              Branding
            </a>
            <a className="retro-pointer border rounded-lg border-perfectPink flex h-8 w-full items-center justify-center gap-2 px-2 text-perfectPink transition-colors hover:text-white hover:bg-perfectPink md:w-fit"
              href="#WebDevelopment">
              Movies
            </a>
            <a className="retro-pointer border rounded-lg border-springGreen flex h-8 w-full items-center justify-center gap-2 px-2 text-springGreen transition-colors hover:text-white hover:bg-springGreen md:w-fit"
              href="#UX/UI">
              Photography
            </a>
            <a className="retro-pointer border rounded-lg border-perfectPink flex h-8 w-full items-center justify-center gap-2 px-2 text-perfectPink transition-colors hover:text-white hover:bg-perfectPink md:w-fit"
              href="#App">
              Creative Coding
            </a>
            <a className="retro-pointer border rounded-lg border-calmPurple flex h-8 w-full items-center justify-center gap-2 px-2 text-calmPurple transition-colors hover:text-white hover:bg-calmPurple md:w-fit"
              href="#App">
              Analog Crafts
            </a>
            <a className="retro-pointer border rounded-lg border-perfectPink flex h-8 w-full items-center justify-center gap-2 px-2 text-perfectPink transition-colors hover:text-white hover:bg-perfectPink md:w-fit"
              href="#App">
              3D
            </a>
          </div>


        </div>

        
        <div title="Photography" className="bg-perfectPink flex flex-col items-center gap-6  text-center  py-16 sm:items-start sm:text-left">
          <h1 className={`font-estrella max-w-full lg:text-[13rem] text-9xl font-medium text-sunnyYellow dark:text-perfectPink px-16`}>
            Photography
          </h1>
          <ImageCarusell src = {["/Projekte/3D/Konzeptart.webp", "/Projekte/3D/KonzeptMaske.webp", "/Projekte/3D/Maske.webp"]} color = "sunnyYellow"></ImageCarusell>

          <p className="md:w-xl self-center text-center w-full">
            Beim Fotographieren ist mir besonders der einsatz von Farben wichtig und das verzaubern des Alltäglichem
          </p>
        </div>

        <div title="Branding" className="bg-calmPurple flex flex-col items-center gap-6  text-center  py-16 sm:items-start sm:text-left">
        </div>

        {myProjects.map((project, index) =>
          <div key={index} id={project.id}>
            <ProjectCard variant="visual" {...project.project} />
          </div>
        )}



      </section>

      <Footer></Footer>
    </main>
    
  );
}
