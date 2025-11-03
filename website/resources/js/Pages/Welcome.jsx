import { Head, Link } from '@inertiajs/react';
import BubbleMenu from "@/Components/NavBar.jsx";
import CurvedLoop from "@/Components/ScrollingText.jsx";
import Intro from "@/Components/Intro.jsx";

export default function Welcome({ auth, laravelVersion, phpVersion }) {
    const handleImageError = () => {
        document
            .getElementById('screenshot-container')
            ?.classList.add('!hidden');
        document.getElementById('docs-card')?.classList.add('!row-span-1');
        document
            .getElementById('docs-card-content')
            ?.classList.add('!flex-row');
        document.getElementById('background')?.classList.add('!hidden');
    };



    return (
        <>
            <Head title="Welcome" />

            <BubbleMenu/>

            <Intro/>
            <CurvedLoop
                marqueeText="Projects • Projects • Projects • Projects • Projects • Projects • Projects • Projects • Projects • Projects • "
                speed={1}
                curveAmount={0}
                direction="right"
                interactive={true}
                className="custom-text-style"
            />
        </>
    );
}
