import { Head, Link } from '@inertiajs/react';
import BubbleMenu from "@/Components/NavBar.jsx";
import CurvedLoop from "@/Components/ScrollingText.jsx";
import Intro from "@/Components/Intro.jsx";
import ProjectCard from "@/Components/ProjectCard.jsx";
import React, { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

import { projects } from '@/Data/projects.js';
import { ExternalLink, Code } from 'lucide-react';

// =================================================================
// PROJECT MODAL COMPONENT (Adjusted to allow dark theme if needed)
// =================================================================

const ProjectModal = ({ project, onClose }) => {
    const modalRef = useRef(null);

    useEffect(() => {
        if (project) {
            gsap.fromTo(modalRef.current,
                { opacity: 0, scale: 0.95 },
                { opacity: 1, scale: 1, duration: 0.4, ease: "power3.out" }
            );
        }
    }, [project]);

    if (!project) return null;

    return (
        // Modal backdrop adjusted for less intrusion
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
            <div
                ref={modalRef}
                className="bg-white p-8 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl"
            >
                {/* ... (Modal content remains the same) ... */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-500 hover:text-gray-900 text-3xl font-light leading-none z-10"
                    aria-label="Close Project Details"
                >
                    &times;
                </button>

                <h2 className="text-4xl font-extrabold text-gray-900 mb-4">{project.title}</h2>
                <img
                    src={project.image}
                    alt={`Screenshot of ${project.title}`}
                    className="w-full h-auto rounded-lg mb-6 shadow-md"
                />

                <p className="text-gray-700 text-lg mb-6">{project.description} (This is where the detailed pitch goes).</p>

                <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map(tag => (
                        <span key={tag} className="text-sm font-semibold px-3 py-1 bg-blue-100 text-blue-800 rounded-full">
                            {tag}
                        </span>
                    ))}
                </div>

                <div className="flex flex-wrap gap-4 mt-4">
                    <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-white bg-blue-600 hover:bg-blue-800 p-3 rounded font-semibold transition-all shadow-md"
                    >
                        <ExternalLink size={20} /> Live Demo
                    </a>
                    {project.github && (
                        <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-gray-700 border border-gray-300 hover:bg-gray-100 p-3 rounded font-semibold transition-all shadow-sm"
                        >
                            <Code size={20} /> Source Code
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
};

// =================================================================
// WELCOME PAGE (MAIN EXPORT)
// =================================================================

export default function Welcome({ auth, laravelVersion, phpVersion }) {
    const featuredProjects = projects.filter(project => project.isFeatured);
    const [selectedProject, setSelectedProject] = useState(null);

    const openModal = (project) => setSelectedProject(project);

    const closeModal = () => {
        const modalElement = document.querySelector('.fixed.inset-0.z-50 .bg-white');
        if (modalElement) {
            gsap.to(modalElement, {
                opacity: 0,
                scale: 0.95,
                duration: 0.3,
                ease: "power2.in",
                onComplete: () => setSelectedProject(null)
            });
        } else {
            setSelectedProject(null);
        }
    };


    // --- GSAP Horizontal Scroll Refs and Logic ---
    const horizontalSectionRef = useRef(null);
    const contentWrapperRef = useRef(null);

    const projectCount = featuredProjects.length;

    useEffect(() => {
        const section = horizontalSectionRef.current;
        const contentWrapper = contentWrapperRef.current;

        if (contentWrapper && section) {
            // Calculate total horizontal movement needed:
            // Scroll Width = Total width of cards + spacing
            const scrollWidth = contentWrapper.scrollWidth;

            // The distance the content needs to travel.
            // We want the last card to stop when the "View All" button is visible.
            const scrollDistance = scrollWidth - window.innerWidth;

            ScrollTrigger.getAll().forEach(trigger => {
                if (trigger.vars.trigger === section) {
                    trigger.kill();
                }
            });

            if (scrollDistance > 0) {
                ScrollTrigger.create({
                    trigger: section,
                    pin: true,
                    start: "top top",
                    end: `+=${scrollDistance}`, // Vertical scroll duration
                    scrub: 1,

                    onUpdate: (self) => {
                        // Move the entire contentWrapper left based on scroll progress
                        gsap.to(contentWrapper, {
                            x: -scrollDistance * self.progress,
                            ease: "none",
                        });
                    }
                });
            }
        }
    }, [projectCount]);


    return (
        <>
            <Head title="Welcome"/>

            {/* Main Dark/Intro Sections */}
            <BubbleMenu/>
            <Intro/>

            {/* --- Projects Section Start --- */}

            {/* 🛑 QUESTION ANSWERED: The CurvedLoop is now REDUNDANT.
               The horizontal scroll takes over the visual break role.
               I'll remove it, but you can uncomment it if you want both.
            */}
            {/* <CurvedLoop ... /> */}

            {/* The Horizontal Scroll Section (BG removed, using main dark theme BG implicitly) */}
            <section
                ref={horizontalSectionRef}
                // Removed bg-white. Added py-0 for a tighter fit between sections.
                className="horizontal-scroll-wrapper py-0 overflow-hidden relative"
            >
                {/* 2. The Inner container that scrolls horizontally */}
                <div
                    ref={contentWrapperRef}
                    // Added initial padding for the first project/title.
                    className="flex flex-row flex-nowrap items-stretch gap-10 lg:gap-16 pt-16 pb-16 h-[50vw]"
                    style={{ width: 'fit-content', paddingLeft: '4rem' }} // Initial padding
                >
                    {/* 🌟 1. "FEATURED WORK" IS NOW THE FIRST SCROLLABLE ITEM */}
                    <div className="flex-shrink-0 w-[40vw] sm:w-[30vw] md:w-[25vw] h-full flex items-center justify-start px-8">
                        <h2 className="text-5xl md:text-6xl font-extrabold text-white leading-tight">
                            Featured<br/>Work
                        </h2>
                    </div>

                    {featuredProjects.map((project) => (
                        <div
                            key={project.id}
                            // 🌟 WIDER CARDS: Adjusted width (w-6/12 or w-[40vw]) and height for 16:9 ratio.
                            className="flex-shrink-0 w-[80vw] sm:w-[60vw] md:w-[40vw] lg:w-[35vw] h-full"
                        >
                            <ProjectCard project={project} onCardClick={openModal} />
                        </div>
                    ))}

                    {/* FINAL PLACEHOLDER: The "View All" Button/Space */}
                    <div className="flex-shrink-0 w-[40vw] h-full flex items-center justify-center pr-16">
                        <button onClick={() => alert('Implement logic to show all projects.')} className="text-3xl font-bold text-gray-400 hover:text-blue-400 transition-colors">
                            View All Projects ({projects.length - featuredProjects.length} hidden) →
                        </button>
                    </div>
                </div>
            </section>

            {/* --- Projects Section End --- */}

            {/* Project Modal Renderer */}
            <ProjectModal project={selectedProject} onClose={closeModal} />
        </>
    );
}
