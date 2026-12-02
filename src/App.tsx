import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout.js';
import Home from './pages/Home.js';
import Projects from './pages/Projects.js';
import Experiences from './pages/Experiences.js';
import Education from './pages/Education.js';

export default function App() {
  const [lang, setLang] = useState<'pt' | 'en'>('pt');
  const toggleLang = () => setLang((l) => (l === 'pt' ? 'en' : 'pt'));

  return (
    <Router>
      <Layout lang={lang} toggleLang={toggleLang}>
        <Routes>
          <Route path="/" element={<Home lang={lang} />} />
          <Route path="/projetos" element={<Projects lang={lang} />} />
          <Route path="/experiencia" element={<Experiences lang={lang} />} />
          <Route path="/formacao" element={<Education lang={lang} />} />
        </Routes>
      </Layout>
    </Router>
  );
}
