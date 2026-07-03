import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { TopHeader } from './components/TopHeader';
import { MobileDrawer } from './components/MobileDrawer';
import { Home } from './pages/Home';
import { CategoryDetail } from './pages/CategoryDetail';

const App: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <Router>
      <div className="min-h-screen bg-background-main text-text-primary font-sans flex">
        {/* Desktop Sidebar */}
        <div className="hidden lg:block">
          <Sidebar />
        </div>

        {/* Mobile Drawer */}
        <MobileDrawer
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
        />

        {/* Main Content Area */}
        <div className="flex-1 lg:pl-[240px] flex flex-col min-h-screen">
          <TopHeader onOpenMobileMenu={() => setIsMobileMenuOpen(true)} />

          <main className="flex-1 p-4 lg:p-8 overflow-x-hidden">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/streaming" element={<CategoryDetail />} />
              {/* Fallback routes for other nav items to the category detail page for demo purposes */}
              <Route path="/music" element={<CategoryDetail />} />
              <Route path="/gaming" element={<CategoryDetail />} />
              <Route path="/books" element={<CategoryDetail />} />
              <Route path="/downloading" element={<CategoryDetail />} />
              <Route path="/torrenting" element={<CategoryDetail />} />
              <Route path="/educational" element={<CategoryDetail />} />
              <Route path="/miscellaneous" element={<CategoryDetail />} />

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
};

export default App;
