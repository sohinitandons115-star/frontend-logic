import { BrowserRouter, Routes,Route } from "react-router-dom";
import Navbar from './components/Navbar.js';
import Home from './components/Home.js';
import ProfileUpdate from '../pages/ProfileUpdate.js';

function App(){
    return(
        <BrowserRouter>
            <Navbar />
            <Routes>
                <Route path="/"element={<Home />} />
                <Route path="/profile" element={<ProfileUpdate />} />
            </Routes>
        </BrowserRouter>
    );
}