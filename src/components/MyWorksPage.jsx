import React, { useEffect } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';

/** Project data – each entry mirrors one row from the original mywork.html. */
const getProjects = (language) => [
  {
    title: 'BarberShop',
    img: 'Screenshot 2026-03-15 130525.png',
    description: language === 'EN'
      ? 'A modern barbershop website designed to showcase services, pricing, and allow customers to easily learn about the barbershop and book appointments.'
      : 'თანამედროვე საპარიკმახეროს ვებსაიტი, შექმნილი სერვისების, ფასებისა და ჯავშანის ჩაწერის საჩვენებლად.',
    link: 'https://github.com/TOMSKI2009/Barberr.git',
    useImgTag: true,
  },
  {
    title: 'Golden BarberShop',
    img: 'Screenshot 2026-03-15 130300.png',
    description: language === 'EN'
      ? 'A stylish and modern website designed for Golden Barbershop, featuring service listings, pricing, and a clean layout that provides a smooth user experience.'
      : 'სტილური და თანამედროვე ვებსაიტი, შექმნილი Golden Barbershop-ისთვის, სერვისების ჩამონათვალით, ფასებითა და სუფთა დიზაინით.',
    link: 'https://github.com/TOMSKI2009/GoldenBarbershop-Finished.git',
    useImgTag: true,
  },
  {
    title: 'Weather',
    img: null,
    description: language === 'EN'
      ? 'A clean and responsive weather website that allows users to check current weather conditions and forecasts for different locations in a simple and user-friendly interface.'
      : 'სუფთა და რესპონსიური ამინდის ვებსაიტი, რომელიც მომხმარებელს საშუალებას აძლევს შეამოწმოს ამინდის მდგომარეობა და პროგნოზი მარტივად და მოხერხებულად.',
    link: 'https://github.com/TOMSKI2009/Weather.git',
    useImgTag: false,
  },
  {
    title: 'OnlineShopping',
    img: 'Screenshot 2026-03-15 130357.png',
    description: language === 'EN'
      ? 'An e-commerce website designed to display products, provide detailed information, and create a smooth and intuitive shopping experience for users.'
      : 'ე-კომერციის ვებსაიტი, შექმნილი პროდუქტების ჩვენების, დეტალური ინფორმაციისა და მოხერხებული საყიდნო გამოცდილების შესაქმნელად.',
    link: null,
    useImgTag: true,
  },
  {
    title: 'Esthetic',
    img: 'Screenshot 2026-03-15 130649.png',
    description: language === 'EN'
      ? 'A clean and stylish website created for an aesthetic brand to present beauty services, treatments, and provide a smooth and visually appealing user experience.'
      : 'სუფთა და სტილური ვებსაიტი, შექმნილი ესთეტიკური ბრენდისთვის, სილამაზის სერვისების, პროცედურებისა და ვიზუალურად მიმზიდველი გამოცდილების წარმოსაჩენად.',
    link: null,
    useImgTag: true,
  },
];

/**
 * MyWorksPage – Displays project cards on a Minecraft cave background.
 */
const MyWorksPage = ({ language }) => {
  useScrollReveal();
  const PROJECTS = getProjects(language);

  const renderProject = (project, idx) => {
    const card = (
      <div className="work-container3" key={idx}>
        <div className="work-item2 scroll-reveal">
          {project.useImgTag ? (
            <img className="work-img1" src={`/photos/${project.img}`} alt={project.title} />
          ) : (
            <div className="work-img3" />
          )}
          <h1 className="hT-work scroll-reveal">{project.title}</h1>
          <p className="pT-work">{project.description}</p>
        </div>
      </div>
    );

    if (project.link) {
      return (
        <a key={idx} className="a2" href={project.link} target="_blank" rel="noopener noreferrer">
          {card}
        </a>
      );
    }
    return card;
  };

  return (
    <div>
      <div className="work-container4" />
      <div className="work-container1">
        {PROJECTS.map((p, i) => renderProject(p, i))}
      </div>
    </div>
  );
};

export default MyWorksPage;
