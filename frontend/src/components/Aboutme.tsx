function About() {
  return (
    <section id="apropos" className="section about">
      <div className="about-container">

        {/* Introduction */}
        <div className="about-heading">
          <span className="about-eyebrow">
            01 / Faisons connaissance
          </span>

          <h2>À propos de moi</h2>

          <p className="about-intro">
            Mon intérêt pour le développement logiciel et la conception
            centrée utilisateur m'ont conduite vers un double cursus
            alliant ingénierie informatique et design global.
          </p>

          <p className="about-description">
            J'aime concevoir des solutions numériques utiles, en
            combinant développement Full Stack, réflexion UX/UI et
            créativité pour répondre à des besoins concrets.
          </p>
        </div>

        {/* Grille de présentation */}
        <div className="about-grid">

          <article className="about-card">
            <span className="about-card-number">01</span>
            <h3>Compétences</h3>
            <div className="about-tags">
              <span>Développement Web</span>
              <span>Développement Logiciel</span>
              <span>UI/UX Design</span>
              <span>Bases de données</span>
              <span>Systèmes embarqués</span>
              <span>Gestion de projet Agile</span>
              <span>Design centré utilisateur</span>
            </div>
          </article>

          <article className="about-card">
            <span className="about-card-number">02</span>
            <h3>Technologies</h3>
            <div className="about-tags">
              <span>Python</span>
              <span>C++</span>
              <span>JavaScript</span>
              <span>React</span>
              <span>Django</span>
              <span>SQL</span>
              <span>Git</span>
              <span>MySQL</span>
              <span>Figma</span>
              <span>Raspberry Pi</span>
              <span>HTML/CSS</span>
            </div>
          </article>

          <article className="about-card">
            <span className="about-card-number">03</span>
            <h3>Langues</h3>

            <ul className="about-languages">
              <li>
                <span>Français</span>
                <strong>Langue maternelle</strong>
              </li>
              <li>
                <span>Arabe marocain
                </span>
                <strong>Bilingue</strong>
              </li>
              <li>
                <span>Anglais</span>
                <strong>B2</strong>
              </li>
              <li>
                <span>Espagnol</span>
                <strong>A1</strong>
              </li>
            </ul>
          </article>

          <article className="about-card">
            <span className="about-card-number">04</span>
            <h3>Technologies</h3>
            <div className="about-tags">
              <span>Travail en équipe</span>
              <span>Écoute active</span>
              <span>Adaptabilité</span>
              <span>Facilitation de groupe</span>
              <span>Esprit d'analyse</span>
            </div>
          </article>

        </div>
      </div>
    </section>
  );
}

export default About;  