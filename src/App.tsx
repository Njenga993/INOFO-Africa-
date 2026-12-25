// src/App.tsx
import SiteHeader from './components/SiteHeader';
import SiteFooter from './components/SiteFooter';
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home';
import About from './pages/About';
import ServicesAfrica from './pages/ServicesAfrica';
import MembershipAfrica from './pages/MembershipAfrica';
import Contact from './pages/Contact';
import ScrollToTopButton from './components/ScrollToTopButton';
import ResourcesPage from './pages/ResourcesPage';
/*import EventPopup from './components/Eventpopup';*/
/*import Snowfall from 'react-snowfall';*/
import './styles/redesign.css';

function App() {
  return (
    <div className="App">
      {/*<EventPopup />*/}
      <SiteHeader />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/membership" element={<MembershipAfrica />} />
        <Route path="/services" element={<ServicesAfrica />} />
        <Route path="/resources" element={<ResourcesPage />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <ScrollToTopButton />
      <SiteFooter />
    </div>
  );
}

export default App;
