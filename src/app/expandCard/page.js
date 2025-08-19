'use client'
import React, {useState} from 'react';
const names = ['Explore The World', 'Wild Forest', 'Sunny Beach', 'City on Winter', 'Mountains - Clouds'];
const imgs = [
  'https://images.unsplash.com/photo-1558979158-65a1eaa08691?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1350&q=80',
  'https://images.unsplash.com/photo-1572276596237-5db2c3e16c5d?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1350&q=80',
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1353&q=80',
  'https://images.unsplash.com/photo-1551009175-8a68da93d5f9?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1351&q=80',
  'https://images.unsplash.com/photo-1549880338-65ddcdfd017b?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1350&q=80'
];
export default function ExpandCard () {
  const [active, setActive] = useState(0);

  return (
    <div className="w-screen flex flex-col items-center justify-center gap-4 dark">
      <header className="mt-4"><h1 className="font-mono text-black dark:text-white text-4xl ">Expanding Cards</h1></header>
      <main className="h-[80vh] flex gap-4 justify-center w-full sm:w-[90%] mx-2">
      {imgs.map((img, index) => (
        <div onClick={() => setActive(index)}key={names[index]} style={{backgroundImage: `url(${img})`}} className={`bg-no-repeat bg-center bg-cover rounded-[3.5rem] min-w-0 ${active === index ? "flex-5" : "flex-1"}  ${index >= 3 ? "hidden sm:flex": "flex"} flex-col justify-end transition-all duration-1000 ease-in-out`}>
          <h3 className={`p-4 ${active=== index ? "opacity-100" : "opacity-0"} text-[2rem] transition-opacity duration-1000 ease-in-out text-white`}>{names[index]}</h3>
        </div>
      ))}
      </main>
    </div>
  )
}