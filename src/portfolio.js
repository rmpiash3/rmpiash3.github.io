/* Personal portfolio data for RIAD MAHAMUD PIASH */

// Website related settings
const settings = {
  isSplash: false,
};

// Home Page
const greeting = {
  title: "RIAD MAHAMUD PIASH",
  logo_name: "RM PIASH",
  nickname: "Battery Digital Twin & Electro-Thermal Safety Researcher",
  subTitle:
    "I develop physics-informed battery models that connect experiments, state estimation, uncertainty-aware risk prediction, and adaptive safety control. I am preparing for a fully funded PhD in the USA or Germany beginning in 2027.",
  focusAreas: [
    "Battery Digital Twin",
    "Electro-Thermal Safety",
    "EKF / MHE",
    "Risk Prediction",
    "Adaptive Derating",
  ],
  resumeLink: "https://rmpiash3.github.io/CV_of_RIAD_MAHAMUD_PIASH.pdf",
  portfolio_repository: "https://github.com/rmpiash3",
};

const socialMediaLinks = [
  {
    name: "Github",
    label: "GitHub",
    link: "https://github.com/rmpiash3",
    fontAwesomeIcon: "fa-github",
    backgroundColor: "#181717",
  },
  {
    name: "LinkedIn",
    label: "LinkedIn",
    link: "https://www.linkedin.com/in/rmpiash4",
    fontAwesomeIcon: "fa-linkedin-in",
    backgroundColor: "#0077B5",
  },
  {
    name: "ResearchGate",
    label: "ResearchGate",
    link: "https://www.researchgate.net/profile/Riad-Piash/research",
    fontAwesomeIcon: "fa-researchgate",
    backgroundColor: "#00CCBB",
  },
  {
    name: "Facebook",
    label: "Facebook",
    link: "https://www.facebook.com/rmpiash3/",
    fontAwesomeIcon: "fa-facebook-f",
    backgroundColor: "#1877F2",
  },
  {
    name: "Gmail",
    label: "Email",
    link: "mailto:riadmahamudpiash@gmail.com",
    fontAwesomePrefix: "fas",
    fontAwesomeIcon: "fa-envelope",
    backgroundColor: "#D14836",
  },
];

const skills = {
  data: [
    {
      title: "Physics-Based Battery Digital Twin Modeling",
      category: "Core PhD Direction",
      summary:
        "Electro-thermal battery modeling, state estimation, and AI-assisted monitoring for safer Li-ion energy-storage systems.",
      fileName: "DataScienceImg",
      skills: [
        "Build interpretable electro-thermal models for Li-ion battery behavior, safety limits, and real-time monitoring.",
        "Use EKF/MHE-style state estimation to infer internal thermal and electrical states from measurable signals.",
        "Connect MATLAB/Simulink, Python, and AI workflows for validation, uncertainty-aware risk prediction, and BMS decision support.",
      ],
      softwareSkills: [
        {
          skillName: "MATLAB",
          fontAwesomeClassname: "vscode-icons:file-type-matlab",
          style: { color: "#e16737" },
        },
        {
          skillName: "Python",
          fontAwesomeClassname: "simple-icons:python",
          style: { color: "#3776AB" },
        },
        {
          skillName: "PyTorch",
          fontAwesomeClassname: "simple-icons:pytorch",
          style: { color: "#EE4C2C" },
        },
        {
          skillName: "State Estimation",
          fontAwesomeClassname: "mdi:chart-bell-curve",
          style: { color: "#16A34A" },
        },
      ],
    },
    {
      title: "AI-Enabled Robotics & Autonomous Systems",
      category: "Applied Intelligent Systems",
      summary:
        "Concept-to-prototype robotics work combining sensing, navigation, mechanical design, and AI decision logic.",
      fileName: "AndroidImg",
      skills: [
        "Develop autonomous-system concepts for detection, navigation, obstacle avoidance, and return-to-base behavior.",
        "Apply computer vision and YOLO-based logic to agricultural, waste-management, and assistive robotics concepts.",
        "Combine sensing, mechanical design, control logic, and AI decision-making into practical engineering prototypes.",
      ],
      softwareSkills: [
        {
          skillName: "Autonomous Systems",
          fontAwesomeClassname: "mdi:robot-industrial",
          style: { color: "#0F766E" },
        },
        {
          skillName: "Machine Learning",
          fontAwesomeClassname: "mdi:brain",
          style: { color: "#7C3AED" },
        },
        {
          skillName: "Image Processing",
          fontAwesomeClassname: "mdi:image-search",
          style: { color: "#2563EB" },
        },
        {
          skillName: "Control Systems",
          fontAwesomeClassname: "mdi:tune-variant",
          style: { color: "#D97706" },
        },
      ],
    },
    {
      title: "Engineering Design, Simulation & Technical Communication",
      category: "Mechanical Foundation",
      summary:
        "A strong mechanical engineering base for modeling physical systems, interpreting simulation outputs, and communicating research clearly.",
      fileName: "DesignImg",
      skills: [
        "Model mechanical systems and assemblies using CATIA V5, SolidWorks, and AutoCAD.",
        "Use ANSYS CFD and engineering simulation to study thermal-fluid behavior, design constraints, and safety-relevant response.",
        "Prepare research-grade reports, figures, presentations, and documentation using LaTeX, OriginLab, and MS Office.",
      ],
      softwareSkills: [
        {
          skillName: "ANSYS",
          fontAwesomeClassname: "simple-icons:ansys",
          style: { color: "#FFB71B" },
        },
        {
          skillName: "CATIA V5",
          fontAwesomeClassname: "mdi:cube-scan",
          style: { color: "#1D4ED8" },
        },
        {
          skillName: "SolidWorks",
          fontAwesomeClassname: "mdi:cube-outline",
          style: { color: "#B91C1C" },
        },
        {
          skillName: "AutoCAD",
          fontAwesomeClassname: "simple-icons:autodesk",
          style: { color: "#0696D7" },
        },
        {
          skillName: "LaTeX",
          fontAwesomeClassname: "simple-icons:latex",
          style: { color: "#008080" },
        },
      ],
    },
  ],
};

const techStack = {
  viewSkillBars: true,
  experience: [
    {
      Stack: "Digital Twin & State Estimation",
      level: "Core research",
      evidence: "Electro-thermal battery models, EKF/MHE workflows, and online internal-state estimation.",
    },
    {
      Stack: "Mechanical Modeling & Simulation",
      level: "Applied",
      evidence: "Thermal-fluid simulation, CAD, reduced-order modeling, and engineering validation.",
    },
    {
      Stack: "Robotics & Autonomous Systems",
      level: "Project experience",
      evidence: "YOLO-enabled detection, assistive robotics, obstacle avoidance, and mechanical prototyping.",
    },
    {
      Stack: "Research & Technical Writing",
      level: "Active",
      evidence: "Manuscript preparation, reproducible reporting, literature synthesis, and conference communication.",
    },
  ],
};

// Language Skill
const sLanguage = {
  viewSkillBars: true,
  experience: [
    {
      Stack: "MATLAB",
      level: "Primary",
      evidence: "Modeling, estimation, control, and engineering analysis",
    },
    {
      Stack: "Python",
      level: "Primary",
      evidence: "Scientific computing, automation, and data workflows",
    },
    {
      Stack: "PyTorch",
      level: "Applied",
      evidence: "Deep-learning and computer-vision experiments",
    },
    {
      Stack: "YOLO",
      level: "Project use",
      evidence: "Detection and classification prototypes",
    },
    {
      Stack: "LaTeX",
      level: "Applied",
      evidence: "Academic manuscripts and technical documents",
    },
  ],
};

// Tools Skill
const tools = {
  viewSkillBars: true,
  experience: [
    {
      Stack: "CATIA V5",
      progressPercentage: "84%",
      level: "Project portfolio",
      workTypes: [
        {
          title: "Design Images",
          description: "Rendered views and design screenshots.",
          link: "",
        },
        {
          title: "CATPart / Assembly",
          description: "Original CATIA part and assembly files.",
          link: "",
        },
        {
          title: "Drafting Sheets",
          description: "2D drawings, dimensions, and export sheets.",
          link: "",
        },
      ],
      works: [
        {
          title: "4 Dimension Model",
          description:
            "CATIA V5 4D practice model with rendered preview and CATPart source file.",
          coverImage: "/catia-works/4-dimension-model/image-1.webp",
          images: [
            {
              title: "4D",
              path: "/catia-works/4-dimension-model/image-1.webp",
            },
          ],
          sourcePackage:
            "/catia-works/4-dimension-model/4-dimension-model-catia-files.zip",
          sourceCount: 1,
          videos: [],
        },
        {
          title: "Steel Bar Deformation Analysis",
          description:
            "Steel bar deformation study with CATIA analysis setup, CATPart files, and post-processing video.",
          coverImage:
            "/catia-works/steel-bar-deformation-analysis/image-1.webp",
          images: [
            {
              title: "Steel Bar",
              path: "/catia-works/steel-bar-deformation-analysis/image-1.webp",
            },
          ],
          sourcePackage:
            "/catia-works/steel-bar-deformation-analysis/steel-bar-deformation-analysis-catia-files.zip",
          sourceCount: 3,
          videos: [
            {
              title: "Post",
              path: "/catia-works/steel-bar-deformation-analysis/video-1.mp4",
            },
          ],
        },
        {
          title: "Car Jack Assembly",
          description:
            "Mechanical car jack assembly modeled from multiple CATParts with CATProduct assembly file.",
          coverImage: "/catia-works/car-jack-assembly/image-1.webp",
          images: [
            {
              title: "Print File",
              path: "/catia-works/car-jack-assembly/image-1.webp",
            },
            {
              title: "Print File 02",
              path: "/catia-works/car-jack-assembly/image-2.webp",
            },
            {
              title: "Print File 03",
              path: "/catia-works/car-jack-assembly/image-3.webp",
            },
          ],
          sourcePackage:
            "/catia-works/car-jack-assembly/car-jack-assembly-catia-files.zip",
          sourceCount: 8,
          videos: [],
        },
        {
          title: "Chair Design",
          description:
            "Chair model design with CATPart source file and preview render.",
          coverImage: "/catia-works/chair-design/image-1.webp",
          images: [
            {
              title: "Chair",
              path: "/catia-works/chair-design/image-1.webp",
            },
          ],
          sourcePackage:
            "/catia-works/chair-design/chair-design-catia-files.zip",
          sourceCount: 1,
          videos: [],
        },
        {
          title: "Class Practice Parts",
          description:
            "CATIA class practice models including basic parts, design exercises, and preview images.",
          coverImage: "/catia-works/class-practice-parts/image-1.webp",
          images: [
            {
              title: "Part 10",
              path: "/catia-works/class-practice-parts/image-1.webp",
            },
            {
              title: "01",
              path: "/catia-works/class-practice-parts/image-2.webp",
            },
            {
              title: "02",
              path: "/catia-works/class-practice-parts/image-3.webp",
            },
          ],
          sourcePackage:
            "/catia-works/class-practice-parts/class-practice-parts-catia-files.zip",
          sourceCount: 13,
          videos: [],
        },
        {
          title: "Class 3D Exercises",
          description:
            "3D class exercise models with CATPart source files and exercise preview images.",
          coverImage: "/catia-works/class-3d-exercises/image-1.webp",
          images: [
            {
              title: "Ex 02",
              path: "/catia-works/class-3d-exercises/image-1.webp",
            },
            {
              title: "Ex 07",
              path: "/catia-works/class-3d-exercises/image-2.webp",
            },
          ],
          sourcePackage:
            "/catia-works/class-3d-exercises/class-3d-exercises-catia-files.zip",
          sourceCount: 3,
          videos: [],
        },
        {
          title: "Class Project 1 Assembly",
          description:
            "CATIA assembly project with top, middle, bottom components and CATProduct file.",
          coverImage: "/catia-works/class-project-1-assembly/image-1.webp",
          images: [
            {
              title: "Final",
              path: "/catia-works/class-project-1-assembly/image-1.webp",
            },
          ],
          sourcePackage:
            "/catia-works/class-project-1-assembly/class-project-1-assembly-catia-files.zip",
          sourceCount: 8,
          videos: [],
        },
        {
          title: "Class Project 2 Assembly",
          description:
            "Second CATIA assembly project with separate parts, final preview, and CATProduct assembly.",
          coverImage: "/catia-works/class-project-2-assembly/image-1.webp",
          images: [
            {
              title: "Final",
              path: "/catia-works/class-project-2-assembly/image-1.webp",
            },
          ],
          sourcePackage:
            "/catia-works/class-project-2-assembly/class-project-2-assembly-catia-files.zip",
          sourceCount: 5,
          videos: [],
        },
        {
          title: "Engine Assembly Simulation",
          description:
            "Engine assembly model with crankshaft, piston, connecting rod files, assembly images, and simulation video.",
          coverImage: "/catia-works/engine-assembly-simulation/image-1.webp",
          images: [
            {
              title: "Engine Assembly",
              path: "/catia-works/engine-assembly-simulation/image-1.webp",
            },
            {
              title: "Connecting Rod Sub Assembly",
              path: "/catia-works/engine-assembly-simulation/image-2.webp",
            },
          ],
          sourcePackage:
            "/catia-works/engine-assembly-simulation/engine-assembly-simulation-catia-files.zip",
          sourceCount: 9,
          videos: [
            {
              title: "Project",
              path: "/catia-works/engine-assembly-simulation/video-1.mp4",
            },
          ],
        },
        {
          title: "Exhaust Manifold Design",
          description:
            "Exhaust manifold surface and solid design with CATPart source and multiple preview angles.",
          coverImage: "/catia-works/exhaust-manifold-design/image-1.webp",
          images: [
            {
              title: "Manifold 03",
              path: "/catia-works/exhaust-manifold-design/image-1.webp",
            },
            {
              title: "Manifold 04",
              path: "/catia-works/exhaust-manifold-design/image-2.webp",
            },
            {
              title: "Manifold 01",
              path: "/catia-works/exhaust-manifold-design/image-3.webp",
            },
            {
              title: "Manifold 02",
              path: "/catia-works/exhaust-manifold-design/image-4.webp",
            },
          ],
          sourcePackage:
            "/catia-works/exhaust-manifold-design/exhaust-manifold-design-catia-files.zip",
          sourceCount: 1,
          videos: [],
        },
        {
          title: "Nut Bolt Assembly Simulation",
          description:
            "Nut and bolt CATIA assembly with source parts, CATProduct file, preview image, and simulation video.",
          coverImage:
            "/catia-works/nut-bolt-assembly-simulation/image-1.webp",
          images: [
            {
              title: "Nut Bolt Assembly",
              path: "/catia-works/nut-bolt-assembly-simulation/image-1.webp",
            },
          ],
          sourcePackage:
            "/catia-works/nut-bolt-assembly-simulation/nut-bolt-assembly-simulation-catia-files.zip",
          sourceCount: 3,
          videos: [
            {
              title: "Simulation Video",
              path: "/catia-works/nut-bolt-assembly-simulation/video-1.mp4",
            },
          ],
        },
        {
          title: "Surface Bottle Design",
          description:
            "Bottle model created with CATIA surface design workflow and source CATPart file.",
          coverImage: "/catia-works/surface-bottle-design/image-1.webp",
          images: [
            {
              title: "Bottle",
              path: "/catia-works/surface-bottle-design/image-1.webp",
            },
            {
              title: "Bottle 01",
              path: "/catia-works/surface-bottle-design/image-2.webp",
            },
          ],
          sourcePackage:
            "/catia-works/surface-bottle-design/surface-bottle-design-catia-files.zip",
          sourceCount: 1,
          videos: [],
        },
        {
          title: "UAV Drone Design",
          description:
            "UAV drone body concept modeled in CATIA V5 with source CATPart and preview image.",
          coverImage: "/catia-works/uav-drone-design/image-1.webp",
          images: [
            {
              title: "UAVs",
              path: "/catia-works/uav-drone-design/image-1.webp",
            },
          ],
          sourcePackage:
            "/catia-works/uav-drone-design/uav-drone-design-catia-files.zip",
          sourceCount: 1,
          videos: [],
        },
        {
          title: "Universal Joint Assembly Simulation",
          description:
            "Universal joint assembly with shaft, bearing, cross parts, CATProduct file, preview image, and simulation video.",
          coverImage:
            "/catia-works/universal-joint-assembly-simulation/image-1.webp",
          images: [
            {
              title: "IMG",
              path: "/catia-works/universal-joint-assembly-simulation/image-1.webp",
            },
          ],
          sourcePackage:
            "/catia-works/universal-joint-assembly-simulation/universal-joint-assembly-simulation-catia-files.zip",
          sourceCount: 4,
          videos: [
            {
              title: "VID 01",
              path: "/catia-works/universal-joint-assembly-simulation/video-1.mp4",
            },
          ],
          note:
            "Large AVI animation was not added to keep the GitHub repository usable; MP4 video is included.",
        },
      ],
    },
    {
      Stack: "SolidWorks",
      progressPercentage: "82%",
      level: "Applied",
      workTypes: [
        {
          title: "Part Models",
          description: "SolidWorks part and assembly files.",
          link: "",
        },
        {
          title: "Render Images",
          description: "Product renders and design previews.",
          link: "",
        },
        {
          title: "Drawing Files",
          description: "Engineering drawings and technical sheets.",
          link: "",
        },
      ],
    },
    {
      Stack: "AutoCAD",
      progressPercentage: "80%",
      level: "Applied",
      workTypes: [
        {
          title: "2D Drawings",
          description: "Mechanical drawing layouts and plans.",
          link: "",
        },
        {
          title: "DWG / DXF Files",
          description: "Original AutoCAD source files.",
          link: "",
        },
        {
          title: "PDF Sheets",
          description: "Exported drawing sheets for viewing.",
          link: "",
        },
      ],
    },
    {
      Stack: "ANSYS CFD",
      progressPercentage: "78%",
      level: "Thermal-fluid simulation",
      workTypes: [
        {
          title: "Simulation Video",
          description: "Flow, thermal, and result animation clips.",
          link: "",
        },
        {
          title: "Result Images",
          description: "Contours, streamlines, and result plots.",
          link: "",
        },
        {
          title: "Project Files",
          description: "Original setup, mesh, and solver files.",
          link: "",
        },
      ],
    },
    {
      Stack: "MATLAB / Simulink",
      progressPercentage: "86%",
      level: "Research workflow",
      workTypes: [
        {
          title: "MATLAB Code",
          description: "Scripts, functions, and analysis notebooks.",
          link: "",
        },
        {
          title: "Simulink Models",
          description: "Original Simulink model files.",
          link: "",
        },
        {
          title: "Plots / Results",
          description: "Simulation plots and technical outputs.",
          link: "",
        },
      ],
    },
    {
      Stack: "MS Office",
      progressPercentage: "88%",
      level: "Technical communication",
      workTypes: [
        {
          title: "Reports",
          description: "Technical reports and project documents.",
          link: "",
        },
        {
          title: "Presentations",
          description: "Slides for project explanation and defense.",
          link: "",
        },
        {
          title: "Data Sheets",
          description: "Tables, calculations, and analysis sheets.",
          link: "",
        },
      ],
    },
  ],
};

// Education Page
const competitiveSites = {
  competitiveSites: [],
};

const degrees = {
  degrees: [
    {
      title: "Dhaka University of Engineering and Technology (DUET)",
      level: "Graduate Research",
      subtitle: "Master of Science (M.Sc.) in Mechanical Engineering - Battery Digital Twin Research",
      logo_path: "duet_logo.png",
      alt_name: "DUET",
      duration: "Expected completion: Mar-Apr 2027",
      cgpa: "3.92 / 4.00",
      resultLabel: "Current CGPA",
      tags: [
        "Battery Digital Twin",
        "Electro-Thermal Safety",
        "EKF / MHE",
        "BMS",
      ],
      descriptions: [
        "Research direction: DFT-informed experimental electro-thermal battery digital twin for Li-ion battery systems.",
        "Working on thermal state estimation, uncertainty-aware risk prediction, adaptive derating, and BMS safety logic.",
        "Current RA work connects tidal-lagoon renewable generation with Li-ion BESS safety and electro-thermal monitoring.",
        "Positioning this M.Sc. pathway for fully funded PhD applications in the USA and Germany for 2027 entry.",
      ],
      website_link: "https://duet.ac.bd/",
    },
    {
      title: "Dhaka University of Engineering and Technology (DUET)",
      level: "Undergraduate Engineering",
      subtitle: "Bachelor of Science (B.Sc.) in Mechanical Engineering",
      logo_path: "duet_logo.png",
      alt_name: "DUET",
      duration: "Oct 2021 - Oct 2025",
      cgpa: "3.34 / 4.00",
      resultLabel: "CGPA",
      tags: [
        "Thermal Systems",
        "Fluid Mechanics",
        "Machine Design",
        "Robotics",
      ],
      descriptions: [
        "Built the core mechanical base: thermodynamics, fluid mechanics, heat transfer, machine design, CAD, and simulation.",
        "Developed research interest in digital twin systems, battery thermal modeling, computational materials, and AI-enabled engineering.",
        "Worked across robotics, engineering society, English language club, and student welfare leadership activities.",
      ],
      website_link: "https://duet.ac.bd/",
    },
    {
      title: "BCMC College of Engineering & Technology",
      level: "Technical Foundation",
      subtitle: "Diploma in Marine Technology",
      logo_path: "bcmc_logo.png",
      alt_name: "BCMC College of Engineering & Technology",
      duration: "July 2016 - Feb 2021",
      cgpa: "3.86 / 4.00",
      resultLabel: "CGPA",
      tags: [
        "Marine Engines",
        "Maintenance",
        "Engineering Drawing",
        "Practical Training",
      ],
      descriptions: [
        "Achieved Merit Position 2 out of 70 students.",
        "Built a hands-on base in marine technology, engine systems, maintenance, workshop practice, and engineering drawing.",
        "Completed practical training in IC engine overhauling and marine engine overhauling.",
      ],
      website_link: "https://www.bcmc.edu.bd/",
    },
  ],
};

const achievementSection = {
  title: "Achievements & Visual Highlights",
  subtitle:
    "Selected conference moments, certificates, recognition, and engineering portfolio evidence that support my PhD-focused research profile.",
  achivementsCards: [
    {
      title: "ICMMPE 2026 Conference Publication",
      subtitle:
        "Paper presentation, certificate receiving, conference sessions, and academic networking moments.",
      image: require("./assests/images/moments/icmmpe2026/icmmpe-2026-stage.webp"),
      footerLink: [
        {
          name: "View story",
          url: "https://rmpiash3.github.io/#/moments/icmmpe-2026",
        },
      ],
    },
    {
      title: "Awards, Certificates & Recognition",
      subtitle:
        "A curated place for gift receiving, certificates, training milestones, and formal academic recognition.",
      image: require("./assests/images/moments/icmmpe2026/icmmpe-2026-certificate.webp"),
      footerLink: [
        {
          name: "View gallery",
          url: "https://rmpiash3.github.io/#/moments",
        },
      ],
    },
    {
      title: "Engineering Design Portfolio",
      subtitle:
        "CATIA V5 and mechanical design evidence with rendered assemblies, source packages, and simulation previews.",
      image: "/catia-works/engine-assembly-simulation/image-1.webp",
      footerLink: [
        {
          name: "View CATIA works",
          url: "https://rmpiash3.github.io/#/catia-works",
        },
      ],
    },
  ],
};

const certifications = {
  certifications: [
    {
      title: "Deep Learning for Images with PyTorch",
      subtitle: "- DataCamp, Nov 2024",
      logo_path: "data_science.svg",
      certificate_link:
        "https://rmpiash3.github.io/certificates/deep-learning-for-images-with-pytorch.pdf",
      alt_name: "DataCamp",
      color_code: "#FEE2E2",
    },
    {
      title: "Image Processing in Python",
      subtitle: "- DataCamp, Nov 2024",
      logo_path: "programmer.svg",
      certificate_link:
        "https://rmpiash3.github.io/certificates/image-processing-in-python.pdf",
      alt_name: "DataCamp",
      color_code: "#E0F2FE",
    },
    {
      title: "Understanding Machine Learning",
      subtitle: "- DataCamp, Nov 2024",
      logo_path: "skill.svg",
      certificate_link:
        "https://rmpiash3.github.io/certificates/understanding-machine-learning.pdf",
      alt_name: "DataCamp",
      color_code: "#FCE7F3",
    },
    {
      title: "Python Data Analysis Course for Beginners",
      subtitle: "- Udemy, Dec 2024",
      logo_path: "developerActivity.svg",
      certificate_link:
        "https://rmpiash3.github.io/certificates/python-data-analysis-course-for-beginners.pdf",
      alt_name: "Udemy",
      color_code: "#FFEDD5",
    },
    {
      title: "Intermediate Python",
      subtitle: "- DataCamp, Nov 2024",
      logo_path: "programmer.svg",
      certificate_link:
        "https://rmpiash3.github.io/certificates/intermediate-python.pdf",
      alt_name: "DataCamp",
      color_code: "#DCFCE7",
    },
    {
      title: "Introduction to Python",
      subtitle: "- DataCamp, Nov 2024",
      logo_path: "programmer.svg",
      certificate_link:
        "https://rmpiash3.github.io/certificates/introduction-to-python.pdf",
      alt_name: "DataCamp",
      color_code: "#DBEAFE",
    },
    {
      title: "Introduction to Excel",
      subtitle: "- DataCamp, Nov 2024",
      logo_path: "blogs_image.svg",
      certificate_link:
        "https://rmpiash3.github.io/certificates/introduction-to-excel.pdf",
      alt_name: "DataCamp",
      color_code: "#F0FDFA",
    },
    {
      title: "English for Everyday",
      subtitle: "- 10 Minute School, Nov 2024",
      logo_path: "manOnTable.svg",
      certificate_link:
        "https://rmpiash3.github.io/certificates/english-for-everyday.pdf",
      alt_name: "10 Minute School",
      color_code: "#FFE4E6",
    },
    {
      title: "Presentation & Public Speaking",
      subtitle: "- 10 Minute School, Nov 2024",
      logo_path: "talksCardBack.svg",
      certificate_link:
        "https://rmpiash3.github.io/certificates/presentation-and-public-speaking.pdf",
      alt_name: "10 Minute School",
      color_code: "#FEF3C7",
    },
  ],
};

// Experience Page
const experience = {
  title: "Experience",
  subtitle: "Research, Teaching, Engineering Practice and Leadership",
  description:
    "Mechanical engineer with active research, teaching, mentoring, robotics leadership, and hands-on training experience across tidal energy systems, CAD, programming, thermodynamics, fluid mechanics, vehicle maintenance, PLC, and engine systems.",
  header_image_path: "experience.svg",
  sections: [
    {
      title: "Current Work",
      experiences: [
        {
          title:
            "Research Assistant - Sustainable Electricity Generation from Tidal Lagoons",
          company: "Dhaka University of Engineering & Technology",
          company_url: "https://duet.ac.bd/",
          logo_path: "duet_logo.png",
          duration: "May 2026 - Present",
          location: "Gazipur, Dhaka, Bangladesh (On-site)",
          description:
            "Research Assistant on Sustainable Electricity Generation from Tidal Lagoons in Coastal Bangladesh: A Demonstration toward Climate-Resilient Infrastructure. My focused contribution is lithium-ion battery energy-storage safety for the electricity generated by the tidal-lagoon system.",
          features: [
            "- Developing electro-thermal monitoring and state-estimation concepts for the Li-ion BESS.",
            "- Studying risk prediction under variable renewable-energy charging and operating conditions.",
            "- Preparing safety limits, adaptive derating concepts, modeling workflows, and technical documentation.",
          ],
          color: "#0F766E",
        },
      ],
    },
    {
      title: "Teaching & Mentoring",
      experiences: [
        {
          title: "Lecturer (Part-Time), Department of Marine Technology",
          company: "BCMC College of Engineering & Technology",
          company_url: "https://www.bcmc.edu.bd/",
          logo_path: "bcmc_logo.png",
          duration: "Mar 2020 - July 2021",
          location: "Bangladesh",
          description:
            "Taught Mechanical Engineering Drawing, Computer-Aided Design (CAD), and Computer Programming Language Sessional with Python and MATLAB.",
          features: [
            "- Mentored students in engineering drawing and CAD workflows.",
            "- Supported hands-on programming sessions using Python and MATLAB.",
          ],
          color: "#5E6A75",
        },
        {
          title: "Lecturer, Department of Mechanical Engineering",
          company: "NEXUS",
          company_url: "https://www.linkedin.com/",
          logo_path: "programmer.svg",
          duration: "Dec 2021 - Dec 2022",
          location: "Bangladesh",
          description:
            "Delivered courses and mentoring support on Mechanics, Thermodynamics, Fluid Mechanics, and Drawing.",
          features: [
            "- Helped students build conceptual clarity across core mechanical engineering subjects.",
            "- Prepared course guidance for problem solving and technical drawing practice.",
          ],
          color: "#4B5563",
        },
      ],
    },
    {
      title: "Training & Industry Exposure",
      experiences: [
        {
          title: "Industrial Attachment Training",
          company: "Bangladesh Road Transport Corporation (BRTC)",
          company_url: "https://brtc.gov.bd/",
          logo_path: "experience.svg",
          duration: "Mar 2025 - April 2025",
          location: "Bangladesh",
          description:
            "Completed vehicle maintenance and repair training with practical exposure to automotive systems.",
          features: [
            "- Studied maintenance workflow, diagnosis, and repair practices.",
            "- Connected mechanical design knowledge with real vehicle service operations.",
          ],
          color: "#667085",
        },
        {
          title: "Industrial Internship",
          company: "National Engineering Development Limited",
          company_url: "https://www.linkedin.com/",
          logo_path: "developerActivity.svg",
          duration: "Feb 2020 - May 2020",
          location: "Bangladesh",
          description:
            "Completed an industrial internship focused on Programmable Logic Controller (PLC) systems.",
          features: [
            "- Worked with industrial control concepts and automation fundamentals.",
            "- Gained exposure to applied engineering systems in industry settings.",
          ],
          color: "#596579",
        },
      ],
    },
    {
      title: "Leadership",
      experiences: [
        {
          title: "Executive Member",
          company: "DUET Robotics Club",
          company_url: "https://duet.ac.bd/",
          logo_path: "duet_logo.png",
          duration: "DUET",
          location: "Gazipur, Bangladesh",
          description:
            "Contributed to robotics activities, project collaboration, and technical community building at DUET.",
          features: [
            "- Worked around autonomous robotics, assistive systems, and competition projects.",
            "- Participated in a technical culture focused on applied engineering problem solving.",
          ],
          color: "#708090",
        },
        {
          title: "Vice President",
          company: "Kapotakkho Student Welfare Association",
          company_url: "https://duet.ac.bd/",
          logo_path: "manOnTable.svg",
          duration: "DUET",
          location: "Gazipur, Bangladesh",
          description:
            "Served in a student welfare leadership role while continuing academic and research work.",
          features: [
            "- Supported student engagement, coordination, and welfare activities.",
            "- Also involved with DUET English Language Club and DUET Society of Mechanical Engineering.",
          ],
          color: "#6B7280",
        },
      ],
    },
  ],
};

// Projects Page
const projectsHeader = {
  title: "Projects",
  description:
    "Research and engineering work presented by problem, role, methods, and current outcome. Battery digital twin and energy-storage safety projects are featured first, followed by robotics, AI, and mechanical design work.",
  avatar_image_path: "projects_image.svg",
};

// Contact Page
const contactPageData = {
  contactSection: {
    title: "Research Contact",
    profile_image_path: "RM_PIASH.webp",
    description:
      "I am seeking fully funded PhD opportunities for 2027 and welcome research collaboration in battery digital twins, BMS, electro-thermal safety, physics-informed estimation, uncertainty-aware prediction, and adaptive control.",
  },
  blogSection: {
    title: "PhD & Research Collaboration",
    subtitle:
      "For a concise view of my fixed research direction, methods, current RA application, and target PhD themes, visit the dedicated research page.",
    link: "https://rmpiash3.github.io/#/research",
    avatar_image_path: "blogs_image.svg",
  },
  addressSection: {
    title: "Address",
    subtitle: "Gazipur, Bangladesh",
    avatar_image_path: "address_image.svg",
    location_map_link: "https://www.google.com/maps/place/Gazipur,+Bangladesh",
  },
  phoneSection: {
    title: "Phone Number",
    subtitle: "+880 1575 62 58 55",
  },
};

const openSource = {
  githubUserName: "rmpiash3",
  githubConvertedToken: "",
};

export {
  settings,
  greeting,
  socialMediaLinks,
  skills,
  techStack,
  sLanguage,
  tools,
  competitiveSites,
  degrees,
  achievementSection,
  certifications,
  experience,
  projectsHeader,
  contactPageData,
  openSource,
};
