import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import AboutMePage from './components/AboutMePage';
import MyWorksPage from './components/MyWorksPage';
import ContactMePage from './components/ContactMePage';

/**
 * App – Root component managing page navigation.
 *
 * Instead of separate HTML files, each "page" is a React component
 * swapped in and out via state. The Header and Footer are shared across all pages.
 */
const App = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [language, setLanguage] = useState('EN');

  // Scroll to top whenever the page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  // Toggle class for Georgian specific styling
  useEffect(() => {
    if (language === 'GE') {
      document.body.classList.add('georgian-lang');
    } else {
      document.body.classList.remove('georgian-lang');
    }
  }, [language]);

  const navigateTo = (page) => setCurrentPage(page);
  const toggleLanguage = () => setLanguage((lang) => (lang === 'EN' ? 'GE' : 'EN'));

  const renderPage = () => {
    switch (currentPage) {
      case 'about':
        return <AboutMePage language={language} />;
      case 'works':
        return <MyWorksPage language={language} />;
      case 'contact':
        return <ContactMePage language={language} />;
      case 'home':
      default:
        return <HomePage language={language} />;
    }
  };

  return (
    <div style={{ margin: 0, padding: 0, overflowX: 'hidden' }}>
      <Header
        variant={currentPage === 'about' ? 'about' : 'default'}
        navigateTo={navigateTo}
        currentPage={currentPage}
        language={language}
        toggleLanguage={toggleLanguage}
      />
      <main className="page-enter" key={currentPage}>
        {renderPage()}
      </main>
      <Footer navigateTo={navigateTo} language={language} />
    </div>
  );
};

export default App;
