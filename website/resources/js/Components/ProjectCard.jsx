// src/components/ProjectCard.jsx (The Creative Version)

import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Code } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger); // Register the plugin once

const ProjectCard = ({ project, onCardClick }) => {
    const cardRef = useRef(null);
    const maxTilt = 10; // Max degree of tilt

    // --- GSAP Hover for Buttons (Keeping yours, as it's clean) ---
    const handleMouseEnter = (ref) => {
        gsap.to(ref.current, { y: -2, scale: 1.02, color: '#1D4ED8', duration: 0.2, ease: "power2.out" });
    };
    const handleMouseLeave = (ref) => {
        gsap.to(ref.current, { y: 0, scale: 1, color: ref === demoButtonRef ? '#2563EB' : '#4B5563', duration: 0.3, ease: "power2.out" });
    };

    // --- GSAP 3D Tilt Effect ---
    const handleMouseMove = (e) => {
        const rect = cardRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        // Calculate tilt based on mouse position relative to center
        const xPct = (e.clientY - centerY) / centerY; // Y position affects X rotation (up/down mouse movement tilts left/right)
        const yPct = (e.clientX - centerX) / centerX; // X position affects Y rotation (left/right mouse movement tilts up/down)

        const rotationX = xPct * maxTilt;
        const rotationY = -yPct * maxTilt;

        gsap.to(cardRef.current, {
            rotationX: rotationX,
            rotationY: rotationY,
            scale: 1.05, // Slight growth on hover for presence
            duration: 0.8,
            ease: 'power1.out',
        });
    };

    const handleMouseOut = () => {
        // Revert card to resting state
        gsap.to(cardRef.current, {
            rotationX: 0,
            rotationY: 0,
            scale: 1,
            duration: 0.8,
            ease: 'elastic.out(1, 0.5)', // Use a nice elastic ease for a 'snap back' feel
        });
    };

    // --- GSAP ScrollTrigger Entry Animation (More impressive than simple fade) ---
    useEffect(() => {
        const delay = cardRef.current.parentElement.style.getPropertyValue('--stagger-delay') || '0s';

        gsap.fromTo(cardRef.current,
            { autoAlpha: 0, y: 50, rotationX: 10 },
            {
                autoAlpha: 1,
                y: 0,
                rotationX: 0,
                delay: parseFloat(delay), // Apply stagger delay from CSS variable
                duration: 1.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: cardRef.current,
                    start: "top bottom-=100",
                    once: true,
                }
            }
        );
    }, []);

    return (
        <div
            ref={cardRef}
            className="project-card relative overflow-hidden rounded-xl border border-gray-200 h-full" // Added h-full
            style={{
                transformStyle: 'preserve-3d',
                transform: 'perspective(1000px)',
                cursor: 'pointer'
            }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseOut}
            onClick={() => onCardClick(project)} // <--- New Click Handler
        >
            {/* 1. Image Area (Occupies the card space) */}
            <div className="relative w-full h-80 bg-gray-100">
                <img
                    src={project.image}
                    alt={`Screenshot of ${project.title}`}
                    className="w-full h-full object-cover transition-opacity duration-500"
                />
                {/* Dark overlay for contrast */}
                <div className="absolute inset-0 bg-black/30 transition-all duration-300 group-hover:bg-black/10"></div>
            </div>

            {/* 2. Information Area (Pinned to the bottom, highly visible) */}
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-white/95 backdrop-blur-sm">
                <h3 className="text-2xl font-bold text-gray-900 mb-1">{project.title}</h3>
                <div className="flex flex-wrap gap-2 mb-3">
                    {project.tags.map(tag => (
                        <span key={tag} className="text-xs font-semibold px-2 py-0.5 bg-blue-100 text-blue-800 rounded-full">
                            {tag}
                        </span>
                    ))}
                </div>
                <p className="text-gray-700 text-sm mb-4 line-clamp-2">{project.description}</p>

                {/* Add a visual indicator that it's clickable */}
                <span className="text-sm font-bold text-blue-600 flex items-center gap-1">
                    View Details <ExternalLink size={14}/>
                </span>
            </div>
        </div>
    );
};

export default ProjectCard;
