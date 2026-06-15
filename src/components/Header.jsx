import React from 'react';

/**
 * Header – Fixed navigation bar shared across all pages.
 *
 * @param {string}   variant     – 'about' uses the crimson stem background; everything else uses the overworld stone.
 * @param {function} navigateTo  – Callback to switch the active page.
 * @param {string}   currentPage – The currently active page for highlighting.
 */
const Header = ({ variant = 'default', navigateTo, currentPage, language, toggleLanguage }) => {
  const headerClass = variant === 'about' ? 'hcontainer-about' : 'hcontainer';

  const navItems = [
    { id: 'about', label: language === 'EN' ? 'About Me' : 'ჩემს შესახებ' },
    { id: 'works', label: language === 'EN' ? 'My Works' : 'ჩემი პროექტები' },
    { id: 'contact', label: language === 'EN' ? 'Contact Me' : 'კონტაქტი' },
  ];

  return (
    <header className="navbar-enter">
      <div className={headerClass}>
        <button className="ah" onClick={() => navigateTo('home')}>
          <h1 className="hi1">{language === 'EN' ? 'Toma' : 'თომა'}</h1>
        </button>
        <nav className="item1" style={{ display: 'flex', alignItems: 'center' }}>
          {navItems.map((item) => (
            <button
              key={item.id}
              className={currentPage === item.id ? 'a1-active' : 'a1'}
              onClick={() => navigateTo(item.id)}
            >
              {item.label}
            </button>
          ))}
          <button className="lang-toggle" onClick={toggleLanguage}>
            {language === 'EN' ? '[EN]' : '[GE]'}
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
