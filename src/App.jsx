import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import { NetHome } from './components/NetHome'
import { NetShows } from './components/NetShows'
import { NetMovie } from './components/NetMovie'
import { NetSports } from './components/NetSports'
import { NetWeb } from './components/NetWeb'
import { Navbar } from './components/Navbar'
import { ErrorNotFound } from './components/ErrorNotFound'
import { WatchComponent } from './components/WatchComponent'
import { Play } from './components/Play'
// import { HeaderComponent } from './components/HeaderComponent'

function App() {

  return(
    <div>
      {/* <HeaderComponent></HeaderComponent> */}
      <Navbar></Navbar>
      <Routes>
        <Route path='/NetHome' element={<NetHome />}></Route>
        <Route path='/NetShows' element={<NetShows />}></Route>
        <Route path='/NetMovie' element={<NetMovie />}></Route>
        <Route path='/NetSports' element={<NetSports />}></Route>
        <Route path='/NetWeb' element={<NetWeb />}></Route>
        <Route path='/WatchComponent/:name' element={<WatchComponent />}></Route>
        <Route path='/Play/:name' element={<Play />}></Route>
        <Route path="/" element = {<NetHome/>}></Route>
        <Route path='/*' element={<ErrorNotFound/>}></Route>
      </Routes>
    </div>
  )
}

export default App;
