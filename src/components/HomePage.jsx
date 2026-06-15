import React, { useEffect } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';

/* Helper – render N identical images */
const imgs = (src, n, cls = 'img2') =>
  Array.from({ length: n }, (_, i) => (
    <img key={i} className={cls} src={`/photos/${src}`} alt="" />
  ));

/**
 * HomePage – Overworld mining-themed landing page.
 *
 * Sections: hero → welcome text → My Works → My Skills → contact portal → bedrock.
 */
const HomePage = ({ language }) => {
  useScrollReveal();

  return (
    <section>
      {/* ── Header spacer (stone bar) ─────────────────────── */}
      <div className="home-container4" />

      {/* ── Hero ──────────────────────────────────────────── */}
      <div className="home-container1">
        <div className="mainT hero-enter">
          <h1 className="hi2">{language === 'EN' ? 'I am Toma Kochalidze' : 'მე ვარ თომა კოჩალიძე'}</h1>
          <h2 className="h2-title">{language === 'EN' ? 'FRONT END DEVELOPER' : 'ფრონტ-ენდ დეველოპერი'}</h2>
        </div>
        <img
          className="imgT4"
          src="data:image/png;base64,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"
          alt=""
        />
        <img className="img5-home hero-enter delay-200" src="/photos/IMG_3325.PNG" alt="Profile" />
      </div>

      {/* ── Grass / dirt separators ───────────────────────── */}
      <div className="home-container2" />
      <div className="home-container2" />

      {/* ── Welcome text panels (floating over stone) ────── */}
      <div className="home-containerT3">
        <div className="item2 scroll-reveal">
          <p className="p4">
            {language === 'EN'
              ? 'Welcome to my portfolio website. Here you can explore the projects I have created and see my work.'
              : 'კეთილი იყოს ჩემს პორტფოლიოს ვებსაიტზე. აქ შეგიძლიათ გაეცნოთ ჩემს პროექტებს და ნახოთ ჩემი ნამუშევრები.'}
          </p>
        </div>
        <div className="item3 scroll-reveal delay-200">
          <p className="p3">
            {language === 'EN'
              ? 'I am a web developer who enjoys building modern and responsive websites.'
              : 'მე ვარ ვებ-დეველოპერი, რომელსაც სიამოვნებას მანიჭებს თანამედროვე და რესპონსიური ვებსაიტების შექმნა.'}
          </p>
        </div>
        <div className="item2 scroll-reveal">
          <p className="p3">
            {language === 'EN'
              ? 'Take a look at my projects and see the different types of websites I have built.'
              : 'გადაახედეთ ჩემს პროექტებს და ნახეთ სხვადასხვა ტიპის ვებსაიტები, რომელიც მე შევქმენი.'}
          </p>
        </div>
        <div className="item3 scroll-reveal delay-200">
          <p className="p3">
            {language === 'EN'
              ? 'Feel free to explore the website and learn more about my work and skills.'
              : 'თავისუფლად დაათვალიერეთ საიტს და გაიგეთ მეტი ჩემს ნამუშევრებსა და უნარებს.'}
          </p>
        </div>
      </div>

      {/* ── Coal ore ─────────────────────────────────────── */}
      <div className="home-container3">
        <div className="maincoal1">
          <div className="coal1">{imgs('Coal_Ore_29_JE5_BE4.webp', 2)}</div>
          <div className="coal1">{imgs('Coal_Ore_29_JE5_BE4.webp', 2)}</div>
          <div className="coal1">{imgs('Coal_Ore_29_JE5_BE4.webp', 2)}</div>
        </div>
      </div>
      <div className="home-container3" />

      {/* ── Copper ore ───────────────────────────────────── */}
      <div className="home-container3">
        <div className="maincoal2">
          <div className="coal1">{imgs('Copper_Ore_29_JE2_BE2.webp', 2)}</div>
          <div className="coal1">{imgs('Copper_Ore_29_JE2_BE2.webp', 3)}</div>
        </div>
      </div>
      <div className="home-container3" />
      <div className="home-container3" />

      {/* ── Iron ore + My Works ──────────────────────────── */}
      <div className="home-container3">
        <div className="maincoal3">
          <div className="coal1">{imgs('Iron_Ore_29_JE6_BE4.webp', 2)}</div>
          <div className="coal1">{imgs('Iron_Ore_29_JE6_BE4.webp', 2)}</div>
        </div>
        <div className="mainT scroll-reveal">
          <h1 className="hi2g">{language === 'EN' ? 'My Works' : 'ჩემი პროექტები'}</h1>
          <div className="mainitem">
            <div className="item4 scroll-reveal">
              <h1 className="h2-title">BarberShop</h1>
              <img className="img6" src="/photos/Screenshot 2026-03-15 130525.png" alt="BarberShop" />
              <p className="p2">
                {language === 'EN'
                  ? 'A modern barbershop website designed to showcase services, pricing, and allow customers to easily learn about the barbershop and book appointments.'
                  : 'თანამედროვე საპარიკმახეროს ვებსაიტი, შექმნილი სერვისების, ფასებისა და ჯავშანის ჩაწერის საჩვენებლად.'}
              </p>
            </div>
            <div className="item5 scroll-reveal delay-100">
              <h1 className="h2-title">Golden BarberShop</h1>
              <img className="img6" src="/photos/Screenshot 2026-03-15 130300.png" alt="Golden BarberShop" />
              <p className="p2">
                {language === 'EN'
                  ? 'A stylish and modern website designed for Golden Barbershop, featuring service listings, pricing, and a clean layout that provides a smooth user experience.'
                  : 'სტილური და თანამედროვე ვებსაიტი, შექმნილი Golden Barbershop-ისთვის, სერვისების ჩამონათვალით, ფასებითა და სუფთა დიზაინით.'}
              </p>
            </div>
            <div className="item6 scroll-reveal delay-200">
              <h1 className="h2-title">Weather</h1>
              <img className="img7" src="/photos/Screenshot 2026-03-15 131141.png" alt="Weather" />
              <p className="p2">
                {language === 'EN'
                  ? 'A clean and responsive weather website that allows users to check current weather conditions and forecasts for different locations in a simple and user-friendly interface.'
                  : 'სუფთა და რესპონსიური ამინდის ვებსაიტი, რომელიც მომხმარებელს საშუალებას აძლევს შეამოწმოს ამინდის მდგომარეობა და პროგნოზი მარტივად და მოხერხებულად.'}
              </p>
            </div>
            <div className="item7 scroll-reveal delay-300">
              <h1 className="h2-title">OnlineShopping</h1>
              <img className="img6" src="/photos/Screenshot 2026-03-15 130357.png" alt="OnlineShopping" />
              <p className="p2">
                {language === 'EN'
                  ? 'An e-commerce website designed to display products, provide detailed information, and create a smooth and intuitive shopping experience for users.'
                  : 'ე-კომერციის ვებსაიტი, შექმნილი პროდუქტების ჩვენების, დეტალური ინფორმაციისა და მოხერხებული საყიდნო გამოცდილების შესაქმნელად.'}
              </p>
            </div>
            <div className="item8 scroll-reveal delay-400">
              <h1 className="h2-titlee">Esthetic</h1>
              <img className="img6" src="/photos/Screenshot 2026-03-15 130649.png" alt="Esthetic" />
              <p className="p2">
                {language === 'EN'
                  ? 'A clean and stylish website created for an aesthetic brand to present beauty services, treatments, and provide a smooth and visually appealing user experience.'
                  : 'სუფთა და სტილური ვებსაიტი, შექმნილი ესთეტიკური ბრენდისთვის, სილამაზის სერვისების, პროცედურებისა და ვიზუალურად მიმზიდველი გამოცდილების წარმოსაჩენად.'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Gold ore ─────────────────────────────────────── */}
      <div className="home-container3">
        <div className="maincoal4">
          <div className="coal1">{imgs('Gold_Ore_29_JE7_BE4.webp', 1)}</div>
          <div className="coal1">{imgs('Gold_Ore_29_JE7_BE4.webp', 2)}</div>
          <div className="coal1">{imgs('Gold_Ore_29_JE7_BE4.webp', 1)}</div>
        </div>
      </div>
      <div className="home-container3" />
      <div className="home-container3" />

      {/* ── Redstone ore ─────────────────────────────────── */}
      <div className="home-container3">
        <div className="maincoal1">
          <div className="coal1">{imgs('Redstone_Ore_29_JE4_BE3.webp', 3)}</div>
          <div className="coal1">{imgs('Redstone_Ore_29_JE4_BE3.webp', 3)}</div>
        </div>
      </div>
      <div className="home-container3" />

      {/* ── Lapis ore ────────────────────────────────────── */}
      <div className="home-container3">
        <div className="maincoal5">
          <div className="coal1">{imgs('Lapis_Lazuli_Ore_29_JE4_BE4.webp', 1)}</div>
          <div className="coal1">{imgs('Lapis_Lazuli_Ore_29_JE4_BE4.webp', 2)}</div>
          <div className="coal1">{imgs('Lapis_Lazuli_Ore_29_JE4_BE4.webp', 2)}</div>
        </div>
      </div>
      <div className="home-container3" />

      {/* ── Diamond ore ──────────────────────────────────── */}
      <div className="home-container3">
        <div className="maincoal6">
          <div className="coal1">{imgs('Diamond_Ore_29_JE5_BE5.webp', 2)}</div>
          <div className="coal1">{imgs('Diamond_Ore_29_JE5_BE5.webp', 2)}</div>
        </div>
      </div>
      <div className="home-container3" />
      <div className="home-container3" />

      {/* ── Deepslate transition ─────────────────────────── */}
      <div className="home-container3">
        <div className="deepslait">{imgs('Deepslate_29_JE3.webp', 4, 'img4')}</div>
      </div>
      <div className="home-container3">
        <div className="deepslait">{imgs('Deepslate_29_JE3.webp', 6, 'img4')}</div>
      </div>

      {/* ── Deepslate copper + My Skills ─────────────────── */}
      <div className="home-container5">
        <div className="maincoal2">
          <div className="coal1">{imgs('Deepslate_Copper_Ore_29_JE2_BE2.webp', 3)}</div>
          <div className="coal1">{imgs('Deepslate_Copper_Ore_29_JE2_BE2.webp', 3)}</div>
        </div>
        <div className="mainT scroll-reveal">
          <h1 className="hi2g">{language === 'EN' ? 'My Skills' : 'ჩემი უნარები'}</h1>
          <div className="mainitem">
            <div className="itemT1 scroll-reveal delay-100">
              <div className="scripts1-home">
                <h1 className="hT8">JavaScript + React</h1>
                <img className="imgT1-home" src="/photos/icons8-js-100.png" alt="JavaScript" />
                <p className="pT1-home">
                  {language === 'EN'
                    ? 'Implementing interactive functionality and dynamic behavior.'
                    : 'ინტერაქტიული ფუნქციონალობისა და დინამიური ქცევის განხორციელება.'}
                </p>
              </div>
            </div>
            <div className="itemT2 scroll-reveal delay-200">
              <div className="scripts1-home">
                <h1 className="hT8">HTML</h1>
                <img className="imgT1-home" src="/photos/icons8-html-5-100.png" alt="HTML" />
                <p className="pT1-home">
                  {language === 'EN'
                    ? 'Creating well-structured and semantic web pages.'
                    : 'კარგად სტრუქტურირებული და სემანტიკური ვებგვერდების შექმნა.'}
                </p>
              </div>
            </div>
            <div className="itemT3 scroll-reveal delay-300">
              <div className="scripts1-home">
                <h1 className="hT8">CSS</h1>
                <img className="imgT1-home" src="/photos/icons8-css-100.png" alt="CSS" />
                <p className="pT1-home">
                  {language === 'EN'
                    ? 'Designing responsive and visually appealing layouts.'
                    : 'რესპონსიური და ვიზუალურად მიმზიდველი განლაგებების დიზაინი.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="home-container5" />

      {/* ── Deepslate coal ───────────────────────────────── */}
      <div className="home-container5">
        <div className="maincoal1">
          <div className="coal1">{imgs('Deepslate_Coal_Ore_29_JE1_BE2.webp', 2)}</div>
        </div>
      </div>
      <div className="home-container5" />

      {/* ── Deepslate iron ───────────────────────────────── */}
      <div className="home-container5">
        <div className="maincoal7">
          <div className="coal1">{imgs('Deepslate_Iron_Ore_29_JE2_BE1.webp', 2)}</div>
          <div className="coal1">{imgs('Deepslate_Iron_Ore_29_JE2_BE1.webp', 2)}</div>
        </div>
      </div>
      <div className="home-container5" />
      <div className="home-container5" />

      {/* ── Deepslate gold ───────────────────────────────── */}
      <div className="home-container5">
        <div className="maincoal1">
          <div className="coal1">
            <img className="img2" src="/photos/Deepslate_29_JE3.webp" alt="" />
            <img className="img2" src="/photos/Deepslate_Gold_Ore_29_JE2_BE1.webp" alt="" />
          </div>
          <div className="coal1">{imgs('Deepslate_Gold_Ore_29_JE2_BE1.webp', 2)}</div>
          <div className="coal1" />
        </div>
      </div>

      {/* ── Deepslate lapis ──────────────────────────────── */}
      <div className="home-container5">
        <div className="maincoal4">
          <div className="coal1">{imgs('Deepslate_Lapis_Lazuli_Ore_29_JE3_BE2.webp', 2)}</div>
          <div className="coal1" />
          <div className="coal1" />
        </div>
      </div>

      {/* ── Stone bricks + portal (contact info) ─────────── */}
      <div className="home-container7">
        <div className="maincoalT2">
          <div className="coal1">{imgs('Mossy_Stone_Bricks_29_JE3_BE2.webp', 2)}</div>
        </div>
        <div className="coal1">
          <img className="img2" src="/photos/Cracked_Stone_Bricks_29_JE3_BE2.webp" alt="" />
        </div>
      </div>

      <div className="home-container7">
        <div className="portal scroll-reveal">
          <div className="contact-info">
            <div className="contact-row">
              <span className="contact-label">{language === 'EN' ? 'Name:' : 'სახელი:'}</span>
              <span className="contact-value">{language === 'EN' ? 'Toma' : 'თომა'}</span>
            </div>
            <div className="contact-row">
              <span className="contact-label">{language === 'EN' ? 'Surname:' : 'გვარი:'}</span>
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

      <div className="home-container7">
        <div className="maincoal8">
          <div className="coal1">
            <img className="img2" src="/photos/Mossy_Stone_Bricks_29_JE3_BE2.webp" alt="" />
          </div>
          <div className="coal1" />
        </div>
      </div>

      <div className="home-container7">
        <div className="maincoalT3">
          <div className="coal1">
            <img className="img2" src="/photos/Cracked_Stone_Bricks_29_JE3_BE2.webp" alt="" />
          </div>
        </div>
      </div>

      <div className="home-container7">
        <div className="coal1">
          <img className="img2" src="/photos/Mossy_Stone_Bricks_29_JE3_BE2.webp" alt="" />
        </div>
        <div className="maincoalT2">
          <div className="coal1">{imgs('Cracked_Stone_Bricks_29_JE3_BE2.webp', 2)}</div>
        </div>
      </div>

      <div className="home-container7" />

      <div className="home-container7">
        <div className="coal1">
          <img className="img2" src="/photos/Mossy_Stone_Bricks_29_JE3_BE2.webp" alt="" />
        </div>
      </div>

      {/* ── Deepslate diamond ────────────────────────────── */}
      <div className="home-container5">
        <div className="maincoal6">
          <div className="coal1">{imgs('Deepslate_Diamond_Ore_29_JE2_BE1.webp', 2)}</div>
          <div className="coal1">
            <img className="img2" src="/photos/Deepslate_Diamond_Ore_29_JE2_BE1.webp" alt="" />
          </div>
        </div>
      </div>
      <div className="home-container5" />

      {/* ── Bedrock ──────────────────────────────────────── */}
      <div className="home-container6" />
    </section>
  );
};

export default HomePage;
