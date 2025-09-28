import {
  AntdSVG,
  CSSSVG,
  ExpressSVG,
  JavascriptSVG,
  MagentaKitchenSVG,
  MongoDBSVG,
  MongooseSVG,
  PrimeReactSVG,
  ReactHookFormSVG,
  ReactSVG,
  SassSVG,
  ShadcnLandingSVG,
  ShadcnSVG,
  ShopApiSVG,
  Sk8terSVG,
  SwaggerSVG,
  TailwindSVG,
  TypescriptSVG,
  VueSVG,
} from "../components/ui/icons";
import { ProjectType } from "../types";
import { NextSVG } from "../components/ui/icons/index";

export const ProjectList: ProjectType[] = [
  {
    icon: <ShadcnLandingSVG />,
    title: "Pop OS Clone",
    subtitle: "OS Website Clone",
    technologies: [
      {
        name: "React",
        icon: (
          <ReactSVG
            color="#61DAFB"
            size={16}
          />
        ),
      },
      {
        name: "TypeScript",
        icon: (
          <TypescriptSVG
            color="#3178C6"
            size={16}
          />
        ),
      },
      {
        name: "Tailwind",
        icon: (
          <TailwindSVG
            color="#06B6D4"
            size={16}
          />
        ),
      },
    ],
    description:
      "A responsive and modern clone of the Pop!_OS website, showcasing the Linux distribution's features and design principles. Built with React and Tailwind CSS for a sleek user experience.",
    imgUrl: "/images/pop-os-clone.png",
    videoUrl: "",
    githubUrl: "https://github.com/Adithya1217/Pop-os-clone",
    websiteUrl: "https://pop-os-clone-tau.vercel.app/",
  },
  {
    icon: <ShadcnLandingSVG />,
    title: "Sepsis Early Prediction",
    subtitle: "ML Healthcare Application",
    technologies: [
      {
        name: "Python",
        icon: (
          <TypescriptSVG
            color="#3776AB"
            size={16}
          />
        ),
      },
      {
        name: "Streamlit",
        icon: (
          <ShadcnSVG
            color="#FF4B4B"
            size={16}
          />
        ),
      },
      {
        name: "Machine Learning",
        icon: (
          <TailwindSVG
            color="#00C853"
            size={16}
          />
        ),
      },
    ],
    description:
      "An advanced machine learning application for early prediction of sepsis in patients. Built with Python and Streamlit, it uses medical data to provide quick and accurate sepsis risk assessments for healthcare professionals.",
    imgUrl: "/images/sepsis app.jpg",
    videoUrl: "",
    githubUrl: "https://github.com/Adithya1217/my-sepsis-app-working",
    websiteUrl: "https://sepsis-early-prediction-f6ppncqwdsjoemxu6detzx.streamlit.app/",
  },
];
