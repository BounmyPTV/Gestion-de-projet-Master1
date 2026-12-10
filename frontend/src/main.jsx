import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './index.css'
import Home from './pages/accueil/Accueil'
import Login from './pages/connexion/Connexion';
import Inscription from './pages/inscription/Inscription';
import Training from './pages/formations/Formations';
import MoaPage from './pages/MOA/MoaPage';
import Blockchain from './pages/blockchain/Blockchain';
import NoCode from './pages/ConcepteurDeveloppeur/ConcepteurDeveloppeur';
import Approche from './pages/approche/Approche';
import Equipe from './pages/equipe/Equipe';
import Contact from './pages/contacts/Contact';
import InformationsImportantes from './pages/infos-import/InformationsImportantes';
import AdminPages from "./pages/Admin/AdminPages";
import DynamicFormation from "./pages/DynamicFormation/DynamicFormation";
import EspaceEtudiant from './pages/etudiant/EspaceEtudiant';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/connexion' element={<Login />}/>
        <Route path='/inscription' element={<Inscription />}/>
        <Route path='/formations' element={<Training />}/>
        <Route path='/moa' element={<MoaPage />} />
        <Route path='/blockchain' element={<Blockchain />}/>
        <Route path='/nocode' element={<NoCode />}/>
        <Route path='/approche' element={<Approche />}/>
        <Route path='/equipe' element={<Equipe />}/>
        <Route path='/contact' element={<Contact />}/>
        <Route path='/infos-importantes' element={<InformationsImportantes />}/>
        <Route path="/admin" element={<AdminPages />} />
        <Route path="/espace-etudiant" element={<EspaceEtudiant/>} />
<Route path="/formation/:slug" element={<DynamicFormation />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
