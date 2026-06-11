// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
// import './App.css'
import WeatherApp from "./weatherApp"

function App() {

  const BG_URL = "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  return (
    <>
      <WeatherApp style={{backgroundImage:`url(${BG_URL})`,height:"100%",width:"100%",textAlign:"center"}}/>
    </>
  )
}

export default App
