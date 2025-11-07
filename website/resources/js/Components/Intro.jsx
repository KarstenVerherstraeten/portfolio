import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import ScrambledText from '@/Components/EncryptText.jsx';
import mugshot from '@/Assets/mugshot.png'; // ideally a transparent PNG

const TEXT_SIZE = 12;
const FONT_FAMILY = 'monospace';
const UPDATE_INTERVAL = 75;
const EFFECT_RADIUS = 150; // radius around mouse in pixels (adjust freely)

// --- Image Pixel Effect Component ---
const ImagePixelEffect = ({ imageUrl, mugshot }) => {
    const canvasRef = useRef(null);
    const [image, setImage] = useState(null);
    const [isHovered, setIsHovered] = useState(false);
    const [binaryGrid, setBinaryGrid] = useState([]);
    const [updateCounter, setUpdateCounter] = useState(0);
    const [mousePos, setMousePos] = useState({ x: null, y: null });

    // Load the image once
    useEffect(() => {
        const img = new window.Image();
        img.src = imageUrl || mugshot || 'https://placehold.co/400x533/000000/cccccc?text=Your+Profile';
        img.crossOrigin = "Anonymous";
        img.onload = () => setImage(img);
    }, [imageUrl, mugshot]);

    // Generate random binary grid
    const generateBinaryGrid = (cols, rows) => {
        const grid = [];
        for (let i = 0; i < cols * rows; i++) {
            grid.push(Math.random() > 0.5 ? '1' : '0');
        }
        setBinaryGrid(grid);
    };

    // Interval to update binary text while hovered
    useEffect(() => {
        let interval;
        if (isHovered && image) {
            interval = setInterval(() => setUpdateCounter(c => c + 1), UPDATE_INTERVAL);
        } else {
            clearInterval(interval);
            setBinaryGrid([]);
        }
        return () => clearInterval(interval);
    }, [isHovered, image]);

    // Track mouse position relative to canvas
    const handleMouseMove = (e) => {
        const rect = canvasRef.current.getBoundingClientRect();
        setMousePos({
            x: (e.clientX - rect.left) * 2, // account for canvas scale
            y: (e.clientY - rect.top) * 2
        });
    };

    // Main canvas drawing
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas || !image) return;
        const ctx = canvas.getContext('2d');

        const originalWidth = image.width;
        const originalHeight = image.height;

        const displayWidth = 400;
        const displayHeight = 533;

        canvas.width = displayWidth * 2;
        canvas.height = displayHeight * 2;
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        const scale = 2;

        if (!isHovered) {
            ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
        } else {
            const tempCanvas = document.createElement('canvas');
            const tempCtx = tempCanvas.getContext('2d');
            tempCanvas.width = originalWidth;
            tempCanvas.height = originalHeight;
            tempCtx.drawImage(image, 0, 0);
            const imageData = tempCtx.getImageData(0, 0, originalWidth, originalHeight).data;

            const step = TEXT_SIZE * scale;
            const columns = Math.floor(canvas.width / step);
            const rows = Math.floor(canvas.height / step);
            generateBinaryGrid(columns, rows);

            // Draw base image faintly (for blending)
            ctx.globalAlpha = 1;
            ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
            ctx.font = `${TEXT_SIZE * scale}px ${FONT_FAMILY}`;
            ctx.textBaseline = 'top';

            for (let i = 0; i < columns; i++) {
                for (let j = 0; j < rows; j++) {
                    const x = i * step;
                    const y = j * step;
                    const charIndex = j * columns + i;
                    const char = binaryGrid[charIndex] || (Math.random() > 0.5 ? '1' : '0');

                    // --- Only draw within mouse radius ---
                    if (mousePos.x === null || mousePos.y === null) continue;
                    const dx = x - mousePos.x;
                    const dy = y - mousePos.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    if (dist > EFFECT_RADIUS * 2) continue; // outside circular area

                    const sampleX = Math.floor((x / canvas.width) * originalWidth);
                    const sampleY = Math.floor((y / canvas.height) * originalHeight);
                    const pixelIndex = (sampleY * originalWidth + sampleX) * 4;
                    if (pixelIndex + 3 >= imageData.length) continue;

                    const r = imageData[pixelIndex];
                    const g = imageData[pixelIndex + 1];
                    const b = imageData[pixelIndex + 2];
                    const a = imageData[pixelIndex + 3]; // alpha channel
                    const brightness = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

                    // Skip transparent pixels (background)
                    if (a < 128) continue;

                    ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
                    ctx.globalAlpha = 0.4 + brightness * 0.6;
                    ctx.fillText(char, x, y);
                    ctx.globalAlpha = 1;
                }
            }
        }
    }, [image, isHovered, updateCounter, mousePos]);

    return (
        <div
            className="w-full h-full relative overflow-hidden transition-all duration-500 transform"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => { setIsHovered(false); setMousePos({ x: null, y: null }); }}
            onMouseMove={handleMouseMove}
        >
            <canvas ref={canvasRef} className="w-full h-full object-cover !block"></canvas>
        </div>
    );
};

// --- Intro Component ---
export default function Intro() {
    const profileImageUrl = mugshot;
    const titleRef = useRef(null);
    const lineRef = useRef(null);

    useEffect(() => {
        if (typeof gsap !== 'undefined') {
            gsap.timeline({ defaults: { ease: "power4.out", duration: 1.5 } })
                .from(titleRef.current, { y: 50, opacity: 0, delay: 0.2 }, 0)
                .from(lineRef.current, { width: 0, duration: 1.2 }, 0.5);
        }
    }, []);

    return (
        <div className="min-h-screen pt-24 pb-12 flex items-center justify-center bg-gray-900 text-white font-inter">
            <div className="max-w-7xl mx-auto px-8 lg:px-16 text-left">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-16 items-center">

                    {/* TEXT SECTION */}
                    <div className="order-2 lg:order-1 lg:col-span-3 text-left">
                        <h1 ref={titleRef} className="text-6xl md:text-8xl font-extrabold leading-tight mb-4">
                            I'm Karsten <span className="text-cyan-400">Verherstraeten</span>
                        </h1>

                        <div ref={lineRef} className="h-1 bg-cyan-400 w-48 mb-6 rounded-full"></div>

                        <h2 className="text-3xl font-light text-gray-400 mb-8">
                            Frontend Specialist & Full-Stack Enthusiast
                        </h2>

                        <ScrambledText
                            className="text-lg text-gray-300"
                            radius={100}
                            duration={1.2}
                            speed={0.5}
                            scrambleChars={"10"}
                        >
                            A motivated 22-year-old developer specializing in creating **dynamic and engaging web applications**. My passion lies in crafting high-performance, aesthetically unique user interfaces, backed by solid full-stack knowledge in frameworks like Laravel and React. I transform creative concepts into innovative, real-world solutions.
                        </ScrambledText>

                        <div className="mt-10 flex gap-4">
                            <button className="bg-cyan-400 text-gray-900 font-bold py-3 px-6 rounded-lg shadow-lg hover:bg-cyan-300 transition-all transform hover:scale-105">
                                See Featured Work
                            </button>
                            <button className="bg-gray-700 text-white font-bold py-3 px-6 rounded-lg shadow-lg border border-gray-600 hover:bg-gray-600 transition-all transform hover:scale-105">
                                Contact Me
                            </button>
                        </div>
                    </div>

                    {/* IMAGE SECTION */}
                    <div className="order-1 lg:order-2 flex justify-center items-start lg:col-span-1">
                        <div className="w-full max-w-sm aspect-[3/4]">
                            <ImagePixelEffect imageUrl={profileImageUrl} mugshot={mugshot} />
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
