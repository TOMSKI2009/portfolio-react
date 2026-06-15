import React from 'react';

/**
 * Footer – Bedrock-themed footer with copyright and quick nav links.
 *
 * @param {function} navigateTo – Callback to switch the active page.
 */
const Footer = ({ navigateTo, language }) => (
  <footer className="footer">
    <p className="footer-text">&copy; {new Date().getFullYear()} {language === 'EN' ? 'Toma Kochalidze. All rights reserved.' : 'თომა კოჩალიძე. ყველა უფლება დაცულია.'}</p>
    <div className="footer-links">
      <button className="footer-link" onClick={() => navigateTo('home')}>{language === 'EN' ? 'Home' : 'მთავარი'}</button>
      <button className="footer-link" onClick={() => navigateTo('about')}>{language === 'EN' ? 'About Me' : 'ჩემს შესახებ'}</button>
      <button className="footer-link" onClick={() => navigateTo('works')}>{language === 'EN' ? 'My Works' : 'ჩემი პროექტები'}</button>
      <button className="footer-link" onClick={() => navigateTo('contact')}>{language === 'EN' ? 'Contact Me' : 'კონტაქტი'}</button>
      <a className="footer-link" href="https://github.com/TOMSKI2009" target="_blank" rel="noopener noreferrer">
        GitHub
      </a>
    </div>
  </footer>
);

export default Footer;
