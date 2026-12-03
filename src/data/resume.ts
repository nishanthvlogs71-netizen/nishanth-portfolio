
import type { ResumeData } from "@/types/resume";

export const resume: ResumeData = {
  name: "NISHANTH S",

  role: "Computer Science Engineering Student",

  college: "Sri Shakthi Institute of Engineering and Technology",

  department: "Computer Science and Engineering",

  phone: "8610236373",

  summary:
    "I am a Computer Science Engineering student passionate about web development, programming and modern technologies. I enjoy building creative websites and exploring new technologies.",

  skills: [
    "Communication",
    "HTML",
    "CSS",
    "JavaScript",
    "Java",
    "Basics of Python",
    "DBMS",
    "React.js",
    "Next.js"
  ],

  projects: [
    {
      title: "Texvalley Super Mall Website",
      semester: "SEM 1",
      category: "Frontend Development",
      description: "A frontend website project developed for Texvalley Super Mall.",
      technologies: ["HTML", "CSS", "JavaScript"]
    },
    {
      title: "SONG Collections Website",
      semester: "SEM 2",
      category: "Frontend and Backend",
      description: "A website project developed with frontend and backend components.",
      technologies: ["HTML", "CSS", "JavaScript"]
    },
    {
      title: "Journey DNA",
      semester: "SEM 3",
      category: "Tourism Platform",
      description: "A tourism platform developed as an academic project.",
      technologies: ["Web Development"]
    }
  ],

  certifications: [
    {
      title: "NPTEL Cloud Computing",
      description: "83% score"
    },
    {
      title: "HackSprint'26",
      description: "Inter-college Hackathon Participation"
    },
    {
      title: "Project Publication Certificate",
      description: "SEM 3"
    }
  ]
};
