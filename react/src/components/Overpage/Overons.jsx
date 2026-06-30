import React from 'react';
import './Overons.css';

const Overons = () => {
  return (
    <main className="overons-page">
      <section className="overons-hero">
        <p className="overons-kicker">Over MovieReview</p>
        <h1>Een plek voor filmliefhebbers met een duidelijke mening.</h1>
        <p>
          MovieReview helpt je films ontdekken, beoordelen en bespreken. Van
          klassiekers tot moderne favorieten: elke review maakt de keuze voor
          je volgende filmavond net wat makkelijker.
        </p>
      </section>

      <section className="overons-grid" aria-label="Wat wij belangrijk vinden">
        <article>
          <span>01</span>
          <h2>Eerlijke reviews</h2>
          <p>
            Gebruikers delen hun eigen ervaring met een film, inclusief score,
            titel en toelichting.
          </p>
        </article>
        <article>
          <span>02</span>
          <h2>Snel ontdekken</h2>
          <p>
            Bekijk posters, genres, trailers en beoordelingen zonder onnodige
            afleiding.
          </p>
        </article>
        <article>
          <span>03</span>
          <h2>Samen kijken</h2>
          <p>
            De beste filmtips ontstaan wanneer kijkers hun mening delen en op
            elkaar voortbouwen.
          </p>
        </article>
      </section>

      <section className="overons-story">
        <div>
          <p className="overons-kicker">Ons doel</p>
          <h2>Meer overzicht, betere filmkeuzes.</h2>
        </div>
        <p>
          Dit project combineert een React frontend met een Laravel API. De
          website is gebouwd om films overzichtelijk te tonen, accounts te
          ondersteunen en reviews veilig op te slaan. Zo blijft de ervaring
          simpel voor bezoekers en duidelijk voor beheerders.
        </p>
      </section>
    </main>
  );
};

export default Overons;
