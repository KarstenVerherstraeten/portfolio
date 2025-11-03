import React from 'react';
import FallingText from '@/Components/FallingText.jsx';

export default function Intro() {
    return (
        <div className="min-h-screen flex items-center justify-center text-white">
            <FallingText
                text={`Welcome to my portfolio! My name is Karsten Verherstraeten a motivated 22-year-old web developer with a passion for creating dynamic and engaging web applications. I specialize in front-end webaplications, but i don't back away from a full stack application since i do have the knowledge. Explore my projects to see how I bring creativity and technical expertise together to build innovative solutions.`}
                highlightWords={['Karsten Verherstraeten', '22-year-old', 'web developer', 'React', 'Bits', 'animated components', 'intuitive user experiences', 'projects', 'creativity', 'technical expertise', 'innovative solutions']}
                highlightClass="highlighted"
                trigger="hover"
                backgroundColor="transparent"
                wireframes={false}
                gravity={0.56}
                fontSize="2rem"
                mouseConstraintStiffness={0.9}
            />

            <p>test</p>
        </div>
    );
}
