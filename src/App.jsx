import { useEffect, useState } from 'react'
import './App.css'
import Reader from './Reader';
import { Routes, Route } from 'react-router';
import Home from './Home';




function App() {



   return (
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/reader" element={<Reader />} />
</Routes>
  );
}

export default App

