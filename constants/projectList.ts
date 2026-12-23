import guitarNoteLab from "@assets/image/projects/guitar-note-lab.png";
import macClipboard from "@assets/image/projects/mac-clipboard.webp";
import wihanSian from "@assets/image/projects/wihan-sean.webp";
import { StaticImageData } from "next/image";

type IProjectList = {
  id: string;
  title: string;
  description: string;
  image: StaticImageData;
  url: string;
};

export const projectList: IProjectList[] = [
  {
    id: "wi-han-sian",
    title: "Wi Han Sian Kamphangphet",
    description:
      "A guide to the sculptures at Wi Han Sian in Kamphaeng Phet, with Thai text-to-speech for exhibit descriptions.",
    image: wihanSian,
    url: "https://wi-han-sian-kamphaengphet.vercel.app/",
  },
  {
    id: "guitar-note-lab",
    title: "Guitar Note Lab",
    description:
      "Practice guitar with Chord Canvas. Find chords, build chord loops, and set a strumming pattern for each beat.",
    image: guitarNoteLab,
    url: "https://guitar-note-lab.vercel.app/",
  },
  {
    id: "mac-clipboard",
    title: "MacClipboard",
    description:
      "A macOS menu bar app that saves copied text and images in a searchable history and lets you pin frequently used clips.",
    image: macClipboard,
    url: "https://mac-clipboard-site.vercel.app/",
  },
];
