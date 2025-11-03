import React from 'react';
import Hello from "@/components/hello";

const Home = () => {
    console.log("What type of component is this?");
    return (
        <main>
        <div className='text-5xl'>Welcome to the Next.js JSM Page</div>
            <Hello/>
        </main>
    )
}

export default Home