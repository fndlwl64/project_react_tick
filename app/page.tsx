"use client";

import { useState } from 'react';
import Image from 'next/image';
import { HomeContent } from './component/HomeContent';
import { AboutContent } from './component/AboutContent';
import { FeaturesContent } from './component/FeaturesContent';

export default function Home() {
  const [activeTab, setActiveTab] = useState('Home');
  
  return (
    <main className="min-h-screen bg-[url('/background.jpg')] 
      bg-center bg-cover px-28 py-5">
      <div className="container">
        <nav className="flex items-center">
          <Image src="/globe.svg" alt="globe" width={40} height={32} />
          <ul className='flex-1 text-center'>
            {['Home', 'About', 'Features', 'Contact'].map( tab => 
              <li key={tab} className="list-none inline-block px-5">
                <button onClick={() => setActiveTab(tab)}
                  className={`no-underline text-white px-2
                  ${activeTab === tab ? 'font-bold underline' : ''}`}>
                  {tab}
                </button>
              </li>  
            )}
          </ul>
          <Image src="/file.svg" alt="file" width={40} height={32} />
        </nav>
        {activeTab === 'Home' && <HomeContent />}
        {activeTab === 'About' && <AboutContent />}
        {activeTab === 'Features' && <FeaturesContent />}
      </div>
    </main>
  );
}
