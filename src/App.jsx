import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './Navbar';
import Home from './Home';
import NewBlog from './NewBlog';
import BlogDetails from './BlogDetails';
import NotFound from './NotFound';

function App() {
  



  return (
    <>
    <Navbar />
    
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/newBlog' element={<NewBlog />} />
      <Route path='/blogs/:id' element={<BlogDetails />} />
      <Route path='*' element={<NotFound />} />
    </Routes>
    </>
  )
}

export default App
