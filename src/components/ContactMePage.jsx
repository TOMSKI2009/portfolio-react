import React, { useEffect } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';

/* Helper – render N identical images */
const imgs = (src, n, cls = 'img2') =>
  Array.from({ length: n }, (_, i) => (
    <img key={i} className={cls} src={`/photos/${src}`} alt="" />
  ));

/**
 * ContactMePage – Stone-brick themed contact page with an end-portal
 * overlay displaying personal contact information.
 */
const ContactMePage = ({ language }) => {
  useScrollReveal();

  return (
    <div>
      <div className="contact-container4" />

      {/* ── Decorative stone brick rows ──────────────────── */}
      <div className="contact-container7">
        <div className="maincoalT2">
          <div className="coal1">{imgs('Mossy_Stone_Bricks_29_JE3_BE2.webp', 2)}</div>
        </div>
        <div className="coal1">
          <img className="img2" src="/photos/Cracked_Stone_Bricks_29_JE3_BE2.webp" alt="" />
        </div>
      </div>

      <div className="contact-container7" />

      <div className="contact-container7">
        <div className="maincoal8">
          <div className="coal1">
            <img className="img2" src="/photos/Mossy_Stone_Bricks_29_JE3_BE2.webp" alt="" />
          </div>
          <div className="coal1" />
        </div>
      </div>

      <div className="contact-container7">
        <div className="maincoalT3">
          <div className="coal1">
            <img className="img2" src="/photos/Cracked_Stone_Bricks_29_JE3_BE2.webp" alt="" />
          </div>
        </div>
      </div>

      <div className="contact-container7">
        <div className="coal1">
          <img className="img2" src="/photos/Mossy_Stone_Bricks_29_JE3_BE2.webp" alt="" />
        </div>
        <div className="maincoalT2">
          <div className="coal1">{imgs('Cracked_Stone_Bricks_29_JE3_BE2.webp', 2)}</div>
        </div>
      </div>

      <div className="contact-container7" />

      <div className="contact-container7">
        <div className="coal1">
          <img className="img2" src="/photos/Mossy_Stone_Bricks_29_JE3_BE2.webp" alt="" />
        </div>
      </div>

      {/* ── End-portal overlay with contact details ──────── */}
      <div className="contact-container7">
        <div className="contact-portal scroll-reveal">
          <div className="contact-info">
            <div className="contact-row">
              <span className="contact-label">{language === 'EN' ? 'Name:' : 'სახელი:'}</span>
              <span className="contact-value">{language === 'EN' ? 'Toma' : 'თომა'}</span>
            </div>
            <div className="contact-row">
              <span className="contact-label">{language === 'EN' ? 'Last Name:' : 'გვარი:'}</span>
              <span className="contact-value">{language === 'EN' ? 'Kochalidze' : 'კოჩალიძე'}</span>
            </div>
            <div className="contact-row">
              <span className="contact-label">{language === 'EN' ? 'Phone:' : 'ტელეფონი:'}</span>
              <span className="contact-value">+995 598-17-90-66</span>
            </div>
            <div className="contact-row">
              <span className="contact-label">{language === 'EN' ? 'Email:' : 'ელფოსტა:'}</span>
              <span className="contact-value">tomiko.kohoalidze@gmail.com</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactMePage;
