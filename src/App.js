import './App.css';
import Navbar from "./Components/Navbar";
import TextArea from "./Components/TextArea";
import React, { useState } from 'react'
import Table from './Table';
import MapComponent from './Components/MapComponent';


function App() {
  const [mode, setMode] = useState('light');
  const togglemode = () => {
    if (mode === 'light') {
      setMode('dark');
      document.body.style.backgroundColor = '#0c3445';
    }
    else {
      setMode('light');
      document.body.style.backgroundColor = 'white';
    }
  }

  return (
    <>
      <Navbar title="TextUtils" about='About' mode={mode} togglemode={togglemode} />
      <div className='container my-3'>
        <TextArea heading="Enter The Text You Want To Analyse" mode={mode} /></div>
      <div className='container p-5'>
        <Table mode={mode} togglemode={togglemode} /></div>
      <div className="App">
        <h1>My Google Map</h1>
        <MapComponent />
      </div>
    </>
  );
}

export default App;
