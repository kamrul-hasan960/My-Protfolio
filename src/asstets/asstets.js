import {
  FaCode,
  FaCss3Alt,
  FaDatabase,
  FaHtml5,
  FaJs,
  FaLightbulb,
  FaMobileAlt,
  FaNodeJs,
  FaPaintBrush,
  FaPhp,
  FaReact,
  FaServer,
  FaTools,
} from 'react-icons/fa';

import profileImg from './profileImg.png';
import projectImg1 from './project4.avif';
import projectImg2 from './nilkham.png';
import projectImg3 from './project6.avif';

export const assets = {
    profileImg,
}


export const aboutInfo = [
    {
      icon: FaLightbulb,
      title: 'Innovative',
      description: 'I love creating unique solutions to complex problems with cutting-edge technologies.',
      color: 'text-purple'
    },
    {
      icon: FaPaintBrush,
      title: 'Design Oriented',
      description: 'Beautiful design and user experience are at the heart of everything I create.',
      color: 'text-pink'
    },
    {
      icon: FaCode,
      title: 'Clean Code',
      description: 'I write maintainable, efficient code following best practices and modern patterns.',
      color: 'text-blue'
    }
  ];



export const skills = [
  {
    title: 'Frontend Development',
    icon: FaReact,
    description: 'Building responsive and interactive user interfaces with modern frameworks.',
    tags: ['React']
  },
  {
    title: 'Backend Development',
    icon: FaServer,
    description: 'Creating robust server-side applications and RESTful APIs with Node.js and .NET.',
    tags: ['Node.js', '.NET', 'Express',]
  },
  {
    title: 'Database Management',
    icon: FaDatabase,
    description: 'Designing and optimizing databases for performance and scalability.',
    tags: ['MongoDB',  'MySQL', ]
  },

  {
    title: 'Tools & Technologies',
    icon: FaTools,
    description: 'Essential tools and technologies I use in my development workflow.',
    tags: ['Git & GitHub',  'Figma',]
  }
];

export const projects = [
  {
    title: "Farmer to Consumer Marketplace",
    description:
      "A full-stack web application that connects farmers directly with consumers. Features include role-based authentication, product management, order processing, admin approval, and secure user management.",
    image: projectImg1,
    tech: ["ASP.NET Core MVC", "C#", "SQL Server", "Bootstrap"],
    icons: [FaDatabase],
    demo: "#",
    code: "#",
  },

  {
    title: "Research & Development Firm Management System(Nilkham)",
    description:
      "A dynamic web application developed for managing research projects, employees, clients, and project workflows. Built using AJAX for seamless user interaction and PHP for backend processing.",
    image: projectImg2,
    tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    icons: [
      FaHtml5,
      FaCss3Alt,
      FaJs,
      FaPhp,
      FaDatabase,
    ],
    demo: "#",
    code: "#",
  },

  {
    title: "E-Commerce Platform",
    description:
      "A modern MERN-based e-commerce application with secure authentication, product catalog, shopping cart, order management, and responsive user interface.",
    image: projectImg3,
    tech: ["React", "JavaScript", "Node.js", "Express.js", "MongoDB"],
    icons: [
      FaReact,
      FaJs,
      FaNodeJs,
      FaDatabase,
    ],
    demo: "#",
    code: "#",
  },
];


