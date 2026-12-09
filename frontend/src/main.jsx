import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './index.css'
import Home from './pages/home/Home'
import Login from './pages/login/Login';
import Training from './pages/trainings/Training';
import MoaPage from './pages/MOA/MoaPage';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/login' element={<Login />}/>
        <Route path="/training" element={<Training />}/>
        <Route path="/moa" element={<MoaPage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
