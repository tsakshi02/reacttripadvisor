import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Hotel from './pages/Hotel'
import Attraction from './pages/Attraction'
import Restaurant from './pages/Restaurant'

export default function App() {
  return (
   <>
      <BrowserRouter>
          <Routes>
            <Route path='' element={<Home/>}/>
            <Route path='/hotel' element={<Hotel/>}/>
            <Route path='/attraction' element={<Attraction/>}/>
            <Route path='/restaurant' element={<Restaurant/>}/>
          </Routes>
      </BrowserRouter>
   </>
  )
}
