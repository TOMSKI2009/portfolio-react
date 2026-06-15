import React, { useEffect } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';

/* Helper – render N identical images */
const imgs = (src, n, cls = 'about-img2') =>
  Array.from({ length: n }, (_, i) => (
    <img key={i} className={cls} src={`/photos/${src}`} alt="" />
  ));

/**
 * AboutMePage – Nether-themed "About Me" page.
 *
 * Sections: hero → bio text → skills → bedrock.
 */
const AboutMePage = ({ language }) => {
  useScrollReveal();

  return (
    <div>
      {/* ── Hero with background image ───────────────────── */}
      <div className="about-container1">
        <div className="about-container6" />
        <div className="about-container5">
          <h1 className="hT2 hero-enter">{language === 'EN' ? 'Full Name:' : 'სრული სახელი:'}</h1>
        </div>
        <div className="about-container7">
          <div className="mainlava2">
            <div className="lava1">
              <div className="netherrack">
                {imgs('Netherrack_29_JE4_BE3.webp', 10)}
              </div>
              <h1 className="hT1">{language === 'EN' ? 'Toma Kochalidze' : 'თომა კოჩალიძე'}</h1>
            </div>
          </div>
        </div>
      </div>

      {/* ── Soul sand + lava + portrait ──────────────────── */}
      <div className="about-container2">
        <div className="mainlava1">
          <div className="lava1">{imgs('Lava_29_JE7.webp', 3)}</div>
          <div className="lava2">{imgs('Lava_29_JE7.webp', 3)}</div>
          <div className="lava2">{imgs('Lava_29_JE7.webp', 3)}</div>
        </div>
        <h1 className="hT3">
          {language === 'EN'
            ? 'This handsome young man is Toma Kochalidze Junior Developer'
            : 'ეს ლამაზი ახალგაზრდა არის თომა კოჩალიძე დამწყები დეველოპერი'}
        </h1>
        <img className="about-img4 hero-enter" src="/photos/IMG_5738.JPG.jpeg" alt="Toma" />
      </div>

      <div className="about-container3" />
      <div className="about-container3" />
      <div className="about-container4" />

      {/* ── Quartz ore + nether bricks + bio text ─────────── */}
      <div className="about-container4">
        <div className="mainlava2">
          <div className="lava1">{imgs('Nether_Quartz_Ore_29_JE3_BE2.webp', 2)}</div>
          <div className="lava2">{imgs('Nether_Quartz_Ore_29_JE3_BE2.webp', 2)}</div>
          <div className="lava2">{imgs('Nether_Quartz_Ore_29_JE3_BE2.webp', 2)}</div>

          <div className="mlava1">
            <div className="about-sign sign-left">
              <h1 className="about-bio-text">
                {language === 'EN'
                  ? "Hi, I'm Toma, a beginner web developer who enjoys building modern and responsive websites. I like turning ideas into real projects and constantly improving my skills in web development."
                  : 'გამარჯობა, მე ვარ თომა, დამწყები ვებ-დეველოპერი, რომელსაც სიამოვნებას მანიჭებს თანამედროვე და რესპონსიური ვებსაიტების შექმნა. მომწონს იდეების რეალურ პროექტებად გადაქცევა და მუდმივად ვიუმჯობესებ ჩემს უნარებს.'}
              </h1>
            </div>
            <div className="about-sign sign-right">
              <h1 className="about-bio-text">
                {language === 'EN'
                  ? 'I have created several projects such as barbershop websites, e-commerce websites, weather apps, and aesthetic business websites. These projects help me practice design, layout, and development.'
                  : 'მე შევქმენი რამდენიმე პროექტი, როგორიცაა საპარიკმახეროს ვებსაიტები, ე-კომერციის ვებსაიტები, ამინდის აპები და ესთეტიკური ბიზნესის ვებსაიტები. ეს პროექტები მეხმარება დიზაინის, განლაგებისა და დეველოპმენტის პრაქტიკაში.'}
              </h1>
            </div>
            <div className="about-sign sign-left">
              <h1 className="about-bio-text">
                {language === 'EN'
                  ? 'My goal is to keep learning programming and become a professional developer in the future.'
                  : 'ჩემი მიზანია გავაგრძელო პროგრამირების სწავლა და მომავალში გავხდე პროფესიონალი დეველოპერი.'}
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* ── Nether gold ore ──────────────────────────────── */}
      <div className="about-container4">
        <div className="mainlava3">
          <div className="lava1">{imgs('Nether_Gold_Ore_29_JE2_BE1.webp', 2)}</div>
          <div className="lava2">{imgs('Nether_Gold_Ore_29_JE2_BE1.webp', 2)}</div>
        </div>
      </div>

      <div className="about-container4" />
      <div className="about-container4" />
      <div className="about-container4" />

      {/* ── More gold ore ────────────────────────────────── */}
      <div className="about-container4">
        <div className="mainlava5">
          <div className="lava1">{imgs('Nether_Gold_Ore_29_JE2_BE1.webp', 2)}</div>
          <div className="lava2">{imgs('Nether_Gold_Ore_29_JE2_BE1.webp', 2)}</div>
          <div className="lava2">{imgs('Nether_Gold_Ore_29_JE2_BE1.webp', 2)}</div>
        </div>
      </div>

      {/* ── Quartz ore ───────────────────────────────────── */}
      <div className="about-container4">
        <div className="mainlava6">
          <div className="lava1">{imgs('Nether_Quartz_Ore_29_JE3_BE2.webp', 3)}</div>
          <div className="lava2">{imgs('Nether_Quartz_Ore_29_JE3_BE2.webp', 3)}</div>
        </div>
      </div>

      <div className="about-container4" />
      <div className="about-container4" />
      <div className="about-container4" />

      {/* ── Ancient debris + Skills ──────────────────────── */}
      <div className="about-container4">
        <div className="mainlava2">
          <div className="lava1">{imgs('Ancient_Debris_29_JE1_BE1.webp', 2)}</div>
        </div>
        <h1 className="hT7">{language === 'EN' ? 'My Skills' : 'ჩემი უნარები'}</h1>
        <div className="Tcontainer1">
          {/* Blackstone brick columns */}
          <div className="mainTlava1">
            <div className="lava1">{imgs('Polished_Blackstone_Bricks_29_JE2_BE2.webp', 3)}</div>
            <div className="lava2">{imgs('Polished_Blackstone_Bricks_29_JE2_BE2.webp', 3)}</div>
            <div className="lava2">{imgs('Polished_Blackstone_Bricks_29_JE2_BE2.webp', 3)}</div>
          </div>
          <div className="mainTlava2">
            <div className="lava1">{imgs('Polished_Blackstone_Bricks_29_JE2_BE2.webp', 3)}</div>
            <div className="lava2">{imgs('Polished_Blackstone_Bricks_29_JE2_BE2.webp', 3)}</div>
            <div className="lava2">{imgs('Polished_Blackstone_Bricks_29_JE2_BE2.webp', 3)}</div>
          </div>
          <div className="mainTlava3">
            <div className="lava1">{imgs('Polished_Blackstone_Bricks_29_JE2_BE2.webp', 3)}</div>
            <div className="lava2">{imgs('Polished_Blackstone_Bricks_29_JE2_BE2.webp', 3)}</div>
            <div className="lava2">{imgs('Polished_Blackstone_Bricks_29_JE2_BE2.webp', 3)}</div>
          </div>

          {/* Skill icons */}
          <div className="mainscript">
            <div className="about-scripts1 scroll-reveal">
              <h1 className="about-hT8">HTML</h1>
              <img className="about-imgT1" src="/photos/icons8-html-5-100.png" alt="HTML" />
              <p className="about-pT1">
                {language === 'EN'
                  ? 'Creating well-structured and semantic web pages.'
                  : 'კარგად სტრუქტურირებული და სემანტიკური ვებგვერდების შექმნა.'}
              </p>
            </div>
            <div className="about-scripts1 scroll-reveal delay-200">
              <h1 className="about-hT9">CSS</h1>
              <img className="about-imgT2" src="/photos/icons8-css-100.png" alt="CSS" />
              <p className="about-pT3">
                {language === 'EN'
                  ? 'Designing responsive and visually appealing layouts.'
                  : 'რესპონსიური და ვიზუალურად მიმზიდველი განლაგებების დიზაინი.'}
              </p>
            </div>
            <div className="about-scripts1 scroll-reveal delay-400">
              <h1 className="about-hT10">JavaScript + React</h1>
              <img className="about-imgT3" src="/photos/icons8-js-100.png" alt="JavaScript" />
              <p className="about-pT2">
                {language === 'EN'
                  ? 'Implementing interactive functionality and dynamic behavior.'
                  : 'ინტერაქტიული ფუნქციონალობისა და დინამიური ქცევის განხორციელება.'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── More decorative rows ─────────────────────────── */}
      <div className="about-container4">
        <div className="mainlava3">
          <div className="lava1">
            <img className="about-img2" src="/photos/Netherrack_29_JE4_BE3.webp" alt="" />
            <img className="about-img2" src="/photos/Nether_Gold_Ore_29_JE2_BE1.webp" alt="" />
          </div>
          <div className="lava2">{imgs('Nether_Gold_Ore_29_JE2_BE1.webp', 2)}</div>
          <div className="lava2">
            <img className="about-img2" src="/photos/Nether_Gold_Ore_29_JE2_BE1.webp" alt="" />
          </div>
        </div>
      </div>

      <div className="about-container4" />

      <div className="about-container4">
        <div className="mainlava2">
          <div className="lava1">{imgs('Nether_Quartz_Ore_29_JE3_BE2.webp', 3)}</div>
          <div className="lava2">{imgs('Nether_Quartz_Ore_29_JE3_BE2.webp', 2)}</div>
        </div>
      </div>

      <div className="about-container4" />
      <div className="about-container4" />

      <div className="about-container4">
        <div className="mainlava3">
          <div className="lava1">
            <img className="about-img2" src="/photos/Netherrack_29_JE4_BE3.webp" alt="" />
            <img className="about-img2" src="/photos/Ancient_Debris_29_JE1_BE1.webp" alt="" />
          </div>
          <div className="lava1">
            <img className="about-img2" src="/photos/Ancient_Debris_29_JE1_BE1.webp" alt="" />
            <img className="about-img2" src="/photos/Netherrack_29_JE4_BE3.webp" alt="" />
          </div>
        </div>
      </div>

      <div className="about-container4" />
      <div className="about-container4" />

      {/* ── Bedrock ──────────────────────────────────────── */}
      <div className="about-container8" />
    </div>
  );
};

export default AboutMePage;
