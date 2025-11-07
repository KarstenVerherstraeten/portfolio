// src/data/projectsData.js

export const projects = [
    {
        id: 1,
        title: "The Three.js Showcase",
        description: "An interactive 3D portfolio element built with Three.js and React-Three-Fiber.",
        tags: ["Three.js", "R3F", "React", "GSAP"],
        link: "https://yourprojectlink.com/three",
        github: "https://github.com/yourname/three-showcase",
        image: "/images/project_three.png", // Image for the card preview
        isFeatured: true, // Use this to easily filter/prioritize
        size: "large",
    },
    {
        id: 2,
        title: "E-Commerce Concept Site",
        description: "A smooth e-commerce design with advanced scrolling effects and micro-interactions.",
        tags: ["Next.js", "Tailwind CSS", "GSAP", "API"],
        link: "https://yourprojectlink.com/ecommerce",
        image: "/images/project_ecommerce.png",
        isFeatured: true,
        size: "",
    },
    {
        id: 3,
        title: "Legacy Portfolio v1",
        description: "My first portfolio build. Good learning experience, but less complex.",
        tags: ["HTML", "CSS", "jQuery"],
        link: "https://yourprojectlink.com/legacy",
        image: "/images/project_legacy.png",
        isFeatured: true, // This project will be hidden initially
        size: "tall",
    },
    // Add more projects here. Only projects with isFeatured: true will show by default.
];
