function Home() {
  return (
    <main className="home">
      <section className="hero">
        <p className="eyebrow">Mensajería simple</p>

        <h1>Bienvenido a ChatApp</h1>

        <p className="hero-text">
          Una aplicación sencilla para organizar tus contactos y
          conversaciones desde un solo lugar.
        </p>

        <div className="hero-actions">
          <a href="/chats" className="button">
            Ver conversaciones
          </a>

          <a href="/agregar" className="button button-secondary">
            Agregar contacto
          </a>
        </div>
      </section>

      <section className="features">
        <article>
          <h2>Conversaciones</h2>
          <p>
            Consultá tus conversaciones y encontrá rápidamente un contacto
            utilizando el buscador.
          </p>
        </article>

        <article>
          <h2>Contactos</h2>
          <p>
            Mantené tus contactos organizados y agregá nuevos cuando quieras.
          </p>
        </article>

        <article>
          <h2>Simple y accesible</h2>
          <p>
            Una interfaz sencilla, clara y adaptable a distintos tamaños de
            pantalla.
          </p>
        </article>
      </section>
    </main>
  );
}

export default Home;