import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomeView from './views/HomeView'
import Sub1 from './views/Sub1'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<HomeView />} />
        <Route path='/sub1' element={<Sub1 />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App