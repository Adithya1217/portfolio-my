import { iconType } from "../types";
import {
  JavascriptSVG,
  TypescriptSVG,
  VueSVG,
  ReactSVG,
  TailwindSVG,
  ExpressSVG,
  NextUISVG,
  PrimeReactSVG,
  PrimeVueSVG,
  QuasarSVG,
  MongoDBSVG,
  ShadcnSVG,
} from "../components/ui/icons";

let color: string = "#9ca3af";
export const techonologyIconList: iconType[] = [
  {
    name: "JavaScript",
    icon: <JavascriptSVG color="#F7DF1E" size={35} />,
  },
  {
    name: "TypeScript",
    icon: <TypescriptSVG color="#3178C6" size={35} />,
  },
  {
    name: "React",
    icon: <ReactSVG color="#61DAFB" size={35} />,
  },
  {
    name: "Tailwind",
    icon: <TailwindSVG color="#38BDF8" size={35} />,
  },
  {
    name: "MongoDB",
    icon: <MongoDBSVG color="#47A248" size={35} />,
  },
  {
    name: "UI",
    icon: <ShadcnSVG color="#6366F1" size={35} />,
  },
  {
    name: "VSCode",
    icon: <svg width={35} height={35} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="32" height="32" rx="6" fill="#22A6F2" /><path d="M8 16L24 8V24L8 16Z" fill="#fff" /></svg>,
  },
  {
    name: "ML/AI",
    icon: <svg width={35} height={35} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="16" cy="16" r="16" fill="#F59E42" /><text x="16" y="21" textAnchor="middle" fontSize="16" fill="#fff" fontFamily="Arial">🤖</text></svg>,
  },
  {
    name: "Express",
    icon: <ExpressSVG color="#000000" size={35} />,
  },
  {
    name: "NextUI",
    icon: <NextUISVG color="#000000" size={35} />,
  },
  {
    name: "Vue",
    icon: <VueSVG color="#4FC08D" size={35} />,
  },
  {
    name: "Docker",
    icon: <svg width={35} height={35} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13.983 2.804a1.5 1.5 0 0 0-1.406-.876C11.041 2.068 8.38 2.5 6.5 3.5c-1.88 1-3.5 3-3.5 5.5v.5c0 3.5 2.5 6 6 6h1c.5 0 1-.5 1-1v-1c0-.5-.5-1-1-1H6c-1.5 0-3-.5-3-2v-.5c0-1.5.5-3 2-4 1.5-.5 4-.5 5.5-.5.5 0 1 .5 1 1v1c0 .5-.5 1-1 1H9.5c-.5 0-1 .5-1 1v1c0 .5.5 1 1 1h1c3.5 0 6-2.5 6-6v-.5c0-1-.5-2-1.5-2.5z" fill="#2496ED"/><path d="M14.5 8.5c-.5 0-1 .5-1 1v1c0 .5.5 1 1 1h1c.5 0 1-.5 1-1v-1c0-.5-.5-1-1-1h-1zM17.5 8.5c-.5 0-1 .5-1 1v1c0 .5.5 1 1 1h1c.5 0 1-.5 1-1v-1c0-.5-.5-1-1-1h-1zM20.5 8.5c-.5 0-1 .5-1 1v1c0 .5.5 1 1 1h1c.5 0 1-.5 1-1v-1c0-.5-.5-1-1-1h-1z" fill="#2496ED"/></svg>,
  },
  {
    name: "Scikit-learn",
    icon: <svg width={35} height={35} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="32" height="32" rx="6" fill="#F7931E"/><text x="16" y="22" textAnchor="middle" fontSize="18" fill="#fff" fontFamily="Arial" fontWeight="bold">SK</text></svg>,
  },
  {
    name: "PyTorch",
    icon: <svg width={35} height={35} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="32" height="32" rx="6" fill="#EE4C2C"/><text x="16" y="22" textAnchor="middle" fontSize="12" fill="#fff" fontFamily="Arial" fontWeight="bold">Torch</text></svg>,
  },
];
