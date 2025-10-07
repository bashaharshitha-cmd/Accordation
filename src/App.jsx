import { useState } from 'react'
import Myaccordian from './assets/Myaccordian'

import './App.css'

import React from 'react'

function App() {
  const items=[{
    tittle: "What is React",
    content: "React is a JavaScript library for building user interfaces, developed by Facebook."
  },
  {

    tittle: "What is Vite",
    content: "Vite is a fast front-end build tool that serves your code via native ES modules during development."
  },
  {
    tittle: "What is Material UI",
    content: "Material UI is a React component library that implements Google's Material Design."
  },
  {

    tittle: "What is an Accordion",
    content: "An accordion is a UI element that expands to reveal hidden information and collapses to hide it."
  },
  {
    tittle: "How do I install dependencies",
    content: "You can install dependencies using npm or yarn, for example: npm install package-name."
  }

  ]
  return (
    <div>
      <Myaccordian items={items}/>
      </div>
  );
};

export default App;