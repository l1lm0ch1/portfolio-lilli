import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import { TranslationProvider } from './i18n/translations';
import Inventory from './pages/Inventory';
import ProjectDetail from './pages/ProjectDetails';
import Hobbies from './pages/Hobbies';
import Contact from './pages/Contact';
import Impressum from './pages/Impressum';
import NotFound from './pages/NotFound';

const legacyPaths = ['/about', '/journey', '/projects', '/inventory'];

export default function App() {
    return (
        <TranslationProvider>
            <div className="min-h-screen bg-night text-parchment">
                <Navbar />
                <ScrollToTop />
                <main>
                    <Routes>
                        <Route path="/" element={<Inventory />} />
                        <Route path="/projects/:id" element={<ProjectDetail />} />
                        <Route path="/hobbies" element={<Hobbies />} />
                        <Route path="/contact" element={<Contact />} />
                        <Route path="/impressum" element={<Impressum />} />
                        {legacyPaths.map(path => (
                            <Route key={path} path={path} element={<Navigate to="/" replace />} />
                        ))}
                        <Route path="*" element={<NotFound />} />
                    </Routes>
                </main>
            </div>
        </TranslationProvider>
    );
}
