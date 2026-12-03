import {Project} from "./project.types"
import { VideoProject } from "./project.types"
import { getImages } from "../utils/imageLoader";
import altTexts from "./photography.json";

export const animationsProject : VideoProject = {
    
        title: "animation Projekt",
        mediaData: {src: "Projekte/Movies/Animation.mp4"},
        sound: true,
        tdlr: ["inhalt"],
}

export const photographs = getImages("Projekte/Photography", altTexts);

export const vueProject : Project = {
    id: "WebDevelopment", project: {
        title: "Find-Your-University",
        mediaData: {src: "https://vez85rxkpaxs5rjm.public.blob.vercel-storage.com/Projekte/Web/FYU/FYU_Klein.mp4"},
        tags: ["Web Development", "Frontend Development", "Vue.js", "Node.js", "Responsive UI", "Component based development", "REST API Integration", "Motion Design"],
        projectTitle: "University Search Web Application",
        tdlr: ["Working in a small team, I was primarily responsible for frontend architecture and API integration. The application consumes and processes external API data to enable dynamic filtering and exploration of study programs.",
          "The user interface was first prototyped in Figma and then implemented using Vue.js with a modular, component-based architecture. Parent–child communication and application state were structured to maintain a scalable and maintainable frontend architecture."
        ],

        imageGallery: [],
        infoCards: [{
          mediaData: {src: "/Projekte/Web/FYU/Filter.webp"},
          video: false,
          text: "Filtering and search functionality are handled through client-side data processing based on the retrieved API data, enabling fast interaction without repeated server requests."
        }, {
          mediaData: { src: "/Projekte/Web/FYU/Favorites.webp"},
          video: false,
          text: "The application also integrates user authentication and server-side storage to persist user-specific preferences such as saved universities."
        },
        {
          mediaData: { src: "/Projekte/Web/FYU/Cards.webp"},
          video: false,
          text: "A responsive, mobile-first design approach was used to ensure usability across desktop, tablet, and mobile devices."
        },
        ]
      }
}

export const astroProject : Project = {
    id: "App", project:
      {
        title: "Web2 Music Application",
        mediaData: {src: "https://vez85rxkpaxs5rjm.public.blob.vercel-storage.com/Projekte/Web/astro/CloudProgramming.mp4"},
        tags: ["Web Development", "TailwindCSS", "Solid.js", "Astro", "SQLite", "Fluid design", "Component based development", "Data architecture"],

        projectTitle: "Full-Stack Web Application with Hybrid Rendering",
        tdlr: ["This project explored full-stack web application architecture using Astro as the core framework, combining server-side rendering with client-side interactivity through Solid.js.",
          "The user interface was built with TailwindCSS following a mobile-first and fully responsive design approach inspired by the Spotify interface. The primary focus was not on visual uniqueness but on developing a reusable, component-based design system."],
        imageGallery: [],
        infoCards: [
          {
            mediaData: { src: "/Projekte/Web/Cloud/Add_To_Playlist.webp"},
            video: false,
            text: "Designed a relational database schema in SQLite, defining structured entity relationships with primary and foreign keys. Contributed to the data modeling and frontend integration, while database setup was handled by a team member."
          },
          {
            mediaData: { src: "/Projekte/Web/Cloud/Responsive.webp"},
            video: false,
            text: "Architected dynamic page templates that retrieve and render backend-stored content via UUID-based routing. This enabled scalable content management while maintaining efficient rendering performance."
          },
        ]
      }
}

export const creativeCodingProject : Project = {
    id: "CreativeCoding", project:
      {
        title: "Generative Animation",
        mediaData: {src: "/Projekte/Coding/Salamander/Salamander.mp4"},
        sound: false,
        tags: ["Creative Coding", "Pjs.5", "JavaScript", "Linear Algebra", "Processing", "Flocking Algorithms", "Inverse Kinematics", "Processing"],
        projectTitle: "Procedural Animation and Behaviour Simulation",
        tdlr: ["This project focuses on combining mathematical modelling, procedural generation, and behavioural algorithms to create a small interactive ecosystem of salamanders. Each salamander is created using a chain of connected body segments defined through distance constraints and linear algebra.",
          "The system is implemented using an object-oriented architecture with JavaScript classes to manage entity behaviour, animation logic, and environmental interaction."
        ],
        imageGallery: [],
        infoCards: [{
          mediaData: { src: "/Projekte/Coding/Salamander/Body.mp4"},
          video: true,
          text: "The body shape emerges from varying segment radii, allowing the creatures to be procedurally generated rather than manually designed. "
        },
        {
          mediaData: { src: "/Projekte/Coding/Salamander/Fish.mp4"} ,
          video: true,
          text: "Movement is simulated through simple flocking behaviours, enabling the salamanders to navigate their environment while searching for berries and avoiding obstacles such as leaves and other creatures. This creates an emergent sense of life similar to fish moving within a pond."
        }, {
          mediaData: { src: "/Projekte/Coding/Salamander/SBody.mp4"},
          video: true,
          text: "Leg movement is generated using an inverse kinematics approach based on the FABRIK algorithm, allowing the limbs to dynamically adjust to the body motion."
        }],
        projectLink: "/salamander"
      }
}

export const lofiRoomProject : Project = {
    id: "", project:
      {
        title: "Interactive Lofi Apartment",
        mediaData: {src: "https://vez85rxkpaxs5rjm.public.blob.vercel-storage.com/Projekte/Web/Dreaming_Plants/DPTrailer_Klein.mp4"},
        tags: ["Web Design", "JavaScript", "CreateJS", "SunCalc", "Adobe Animate", "HTML5 Canvas", "Motion Design"],
        projectTitle: "Interactive Web Experience with Dynamic Animations",
        tdlr: ["Dreaming Plants is an interactive web experience designed as a relaxing second-screen environment for studying or unwinding. The application presents a hand-drawn apartment scene where animated elements create a calm, living atmosphere and allow for small user interactions.",
          "The environment combines passive ambient animations with interactive elements. Objects within the room react to user input, such as a computer that launches a built-in Pomodoro timer for focused study sessions. Randomized animation delays and event-driven interactions help simulate a natural, dynamic environment.",
        ],
        imageGallery: [
          { src: "/Projekte/Web/DreamingPlants/Videos/Timer.webp", alt: "Rendering of the website on a PC, showing a pomodoro timer function in front of the illustrated room"}, 
          { src:"/Projekte/Web/DreamingPlants/Videos/Night.jpg", alt: "the illustrated room at night, in a bluish tone and clouds outside"},
          { src: "/Projekte/Web/DreamingPlants/Videos/Day.jpg", alt:" the illustrated room at sunrise"}
        ],
        infoCards: [{
          mediaData: { src: "https://vez85rxkpaxs5rjm.public.blob.vercel-storage.com/Projekte/Web/Dreaming_Plants/PageAnimation.mp4"},
          video: true,
          text: "This project explores how web technologies can be used to create interactive, game-like browser experiences that blend animation, environmental simulation, and user interaction"

        }, {
          mediaData: { src: "https://vez85rxkpaxs5rjm.public.blob.vercel-storage.com/Projekte/Web/Dreaming_Plants/Sunset-Sunrise.mp4"},
          video: true,
          text: "A key feature of the project is a dynamic lighting system based on the user's real-world time of day. Using the SunCalc library together with browser geolocation, the application calculates solar positions and adjusts the scene lighting accordingly. Five different lighting states simulate the transition from midnight to midday, including sunrise and sunset phases, creating an immersive ambient effect."
        },
        {
          mediaData: { src: "https://vez85rxkpaxs5rjm.public.blob.vercel-storage.com/Projekte/Web/Dreaming_Plants/PlattenSpieler.mp4"},
          video: true,
          text: "All animations were created in Adobe Animate and exported as HTML5 canvas objects. JavaScript and CreateJS were used to control animation timing, trigger mouse events, and manage dynamic scene behaviour."
        }
        ],
        projectLink: "https://dreamingplants.com/"
      }
}

export const flutterProject : Project = {
    id: "", project:
      {
        title: "Flutter Art Archive",
        mediaData: {src: "https://vez85rxkpaxs5rjm.public.blob.vercel-storage.com/Projekte/App/FlutterProjektTrailer.mp4"},
        sound: false,
        tags: ["App Development", "Flutter", "Firebase", "Cross Plattform Application", "Material Design"],

        projectTitle: "Mobile Application for Artists to Manage and Archive Artworks",
        tdlr: ["This project explored Flutter’s widget-based architecture through the development of a mobile application that allows artists to securely document and manage their artworks. The user interface was designed using Google's Material Design component system and implemented with Flutter’s widget structure.",
          "The application focuses on a clean, component-driven UI architecture and responsive interaction patterns typical for modern mobile applications.",
          "The application implements full CRUD functionality for artwork records using Firebase, enabling a simple but functional archive system."],
        imageGallery: [],
        infoCards: [{
          mediaData: { src: "https://vez85rxkpaxs5rjm.public.blob.vercel-storage.com/Projekte/App/Screen1.jpg"},
          video: false,
          text: "The main technical challenge of the project was understanding Flutter’s widget hierarchy and establishing efficient communication between parent and child widgets while maintaining a modular UI structure."


        }, {
          mediaData: {src: "https://vez85rxkpaxs5rjm.public.blob.vercel-storage.com/Projekte/App/Screen2.jpg"},
          video: false,
          text: "Developed in a two-person team. I was primarily responsible for UI architecture, widget implementation, and backend integration, while also contributing to the data structure design. The Firebase backend setup was implemented by my teammate."


        }]
      }
}

export const anywayProject : Project = {
    id: "UX/UI", project:
      {
        title: "Website Redesign",
        mediaData: {src: "https://vez85rxkpaxs5rjm.public.blob.vercel-storage.com/Projekte/Web/anyway/anywayTrailer_Klein.mp4"},
        tags: ["Web Design", "UI Design", "Figma", "WordPress", "php", "Bricks", "Responsive Design", "Information Architecture", "Motion Design"],
        projectTitle: "NGO Website Design and Development",

        tdlr: ["This project involved the redesign and development of the website for the youth center anyway e.V. following a new branding initiative. The goal was to translate the updated visual identity into a modern, accessible website while restructuring a large amount of existing content."
        ], imageGallery: [
          { src:"/Projekte/Web/Anyway/Startpage.jpg", alt:"Image of the anyway startpage; Short header with information about anyway; info for the next event; a decorative image of a young man at a pride festival holding a anyway sign."}, 
          { src:"/Projekte/Web/Anyway/Spenden.jpg", alt: "Image of the donation section of the anyway startpage"}, 
          { src:"/Projekte/Web/Anyway/Tin.jpg", alt: "image of two phone screens showing the anyway startpage"}
        ],
        infoCards: [
          {
            mediaData: {src: "/Projekte/Web/Anyway/Sinus.jpg", alt: "diagramm of Sinus milieus with the userbase in the upper right corner"},
            video: false,
            text: "Extensive user and stakeholder analysis helped identify the needs of young participants, sponsors, and government officials."
          },{
            mediaData: {src: "/Projekte/Web/Anyway/StartpageFlow.png", alt: "diagramm of the startpage. Catching Landingpage; Mission Statement; three pillars (joy, support, expertise); projects (events, support, wir+); facts and data; newsletter; News; donation"},
            video: false,
            text: "Research into NGO web design and sponsorship acquisition strategies helped define the information architecture and structure of the new homepage."
          },
          {
            mediaData: {src: "/Projekte/Web/Anyway/Grid.png", alt: "Responsive pixel grid showcased in phone and big screen size"},
            video: false,
            text: "An atomic design system helped create a fluid and consistent design that could be seamlessly translated into code."
          },{
            mediaData: {src: "https://vez85rxkpaxs5rjm.public.blob.vercel-storage.com/Projekte/Web/anyway/Startpage.mov"},
            video: true,
            text: "The homepage"
          },
          {
            mediaData: {src: "/Projekte/Web/Anyway/Spaces.jpg", alt: "Anyway page for the young and feel good anyspace on phone screens. Both with a large inviting image and a short message for highlighting the weekday of the repeating events."},
            video: false,
            text: "The youth center's activities each have their own dedicated pages, featuring a responsive color-coding system that highlights different events, activities, and key participant groups."
          },{
            mediaData: {src: "https://vez85rxkpaxs5rjm.public.blob.vercel-storage.com/Projekte/Web/anyway/Spaces.mov"},
            video: true,
            text: "AnySpaces can be accessed through both the navigation bar and the homepage."
          },
          {
            mediaData: {src: "/Projekte/Web/Anyway/Kalender.jpg", alt: "Anyway event calender on phone screens. A card with an preview image, an icon for the type of event, name, date, and the option to see more."},
            video: false,
            text: "A calendar was implemented to provide a quick and clear overview of all activities offered by anyway e.V."
          },
          {
            mediaData: {src: "https://vez85rxkpaxs5rjm.public.blob.vercel-storage.com/Projekte/Web/anyway/Kalender.mov"},
            video: true,
            text: "Additional interface elements such as countdowns were introduced to highlight upcoming events and help users plan participation."
          },
          
          {
            mediaData: {src: "/Projekte/Web/Anyway/Wir.jpg", alt: "Startpage showing the Wir+ Explain section"},
            video: false,
            text: "The website was implemented using WordPress with the Bricks builder to allow the organization to manage and update content independently within a familiar CMS environment."
          }
        ],
        projectLink: "https://baukasten.alexander-k-design.com"
      }
}

export const oceanGuardProject : Project =    
{
      id: "Brand", 
      project:
      {
        title: "Cross Media Campaign",
        mediaData: {src: "https://vez85rxkpaxs5rjm.public.blob.vercel-storage.com/Projekte/UX/OC_Trailer_Klein.mp4"},
        tags: ["UX Research", "Design Thinking Process", "Expert Interviews", "Prototyping", "User Analysis", "Cross Media", "Targeted Marketing", "Motion Design"],
        projectTitle: "Ocean Guard - Cross Media Campaign with focus on illustration, user experience research and prototyping",

        tdlr: ["Ocean Guard is a fictional campaign meant to motivate people to consume less fish. The focus was on researching how people can be motivated to reduce their consumption, and then apply this knowledge to create a multimedia campaign.",
        ], imageGallery: [
          { src:"/Projekte/UX/OC/Poster.png"},
        ],
        infoCards: [{
          mediaData: {src: "/Projekte/UX/OC/TrendAnalyse.jpg", alt: "trend analyse with the relevant mega trends highlighted; Neo-ecology"} ,
          video: false,
          text: "Using 8 different Methods we created a deep analyiss of the current state of the problem and possible solutions which helpt us to formulate project leading problem and vision statements"
        },
        {
          mediaData: {src: "/Projekte/UX/OC/Personas_Johanna.jpg", alt: "user-persona Johanna, with a picture, her relevant values, interests and hesitations. "},
          video: false,
          text: "User research helpt us define out core audience, and therefore create a targeted approch which would make the campain attracive and doable for the target audience."
        },{
          mediaData: {src: "/Projekte/UX/OC/Umfrage1.jpg", alt: "Results of a survey question about fish consumption, showing a diverse split with the most common answers being never or 2-3 times a month"},
          video: false,
          text: "An Interview with an Expert at follow food (former follow fish), and a Target audience survery helped us identify why people eat or dont eat fish and how different approaches to increase conscious consumption choices are recived."
        },{
          mediaData: {src: "/Projekte/UX/OC/SchwarzValues.jpg", alt:"Exlanation grafik for the Schwarz-Theroy showing a grid of self-Enhancement, Openess to Change, Conservation and Self-Trandence"},
          video: false,
          text: "We created four different characters, based on swarz theory of universal human values, to group our target audience into micro target groups. We designed an online quizz which helped Users to find their Ocean Guard Hero based on their circumstance and life values."
        },{
          mediaData: {src: "/Projekte/UX/OC/Challenges.jpg", alt: "Challenges for a selected consumption type an character group, focusing on sustainable alternatives to fish with simple non-challenging cosume options. On of the changenges reads: #Green fish, only eat fish which is certified as sustainable with a link to the certification manual"},
          video: false,
          text: "24 Unique challenges helped offer each User opportunities to bring change into their consumption habbits."
        },
        {
          mediaData: {src: "/Projekte/UX/OC/Website.jpg", alt:"different section of the Startpage on phone screens"},
          video: false,
          text: "We created a protoype for an ocean guard app which would allowe users to take the quizz, get in contact with other ocean guards, start and finish challenges and read up on targeted information."
        },
        {
          mediaData: {src: "/Projekte/UX/OC/Styleguide.jpg"},
          video: false,
          text: "By creating a flexible design system based on an atomic design approach we were able to create a unique brand identiy, representable on every medium."
        },
        ]

      }
    }

export const blenderProject : Project = 
    {
        id: "3D",
        project: {
            title: "3D Modelling",
            mediaData: {src: "https://vez85rxkpaxs5rjm.public.blob.vercel-storage.com/Projekte/3D/KyaraTrailer_Klein.mp4"},
            tags: ["3D Design", "Blender", "After Effects", "Motion Design"],

            projectTitle: "KYARA is a Blender 3D model based on dystopian concept design",
            tdlr: ["This is an exploration of Blender as a 3D modelling platform. The Model was created based on a unique concept art for this project. Blender was used to sculpt the model, creating a minimal topography. Adobe Substance painter was used to color the model. Different Scenes were created in Blender with unique camera movement, lighting, and background sets. Finally, a cinematic trailer was created with After Effects.",
            ], imageGallery: [
              { src:"https://vez85rxkpaxs5rjm.public.blob.vercel-storage.com/Projekte/3D/Konzeptart.webp", alt: "Conceptart with the figure drawn in a grey mega city"},
              { src: "https://vez85rxkpaxs5rjm.public.blob.vercel-storage.com/Projekte/3D/KonzeptMaske.webp", alt: "Conceptart of the face and semi opague helmet of the figure"},
              { src: "https://vez85rxkpaxs5rjm.public.blob.vercel-storage.com/Projekte/3D/Maske.webp", alt:"untextured rendering of the helmet model"}],
            infoCards: []
        }
    }

export const codingProjects : Project[] = [
    vueProject,
    astroProject,
    creativeCodingProject,
    lofiRoomProject,
    flutterProject,
]

export const brandingProjects : Project[] = [
    anywayProject,
    oceanGuardProject,
]

export const creativeCodingProjects : Project[] = [
    creativeCodingProject,
    lofiRoomProject
] 