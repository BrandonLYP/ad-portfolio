function Hero() {
    const scrollTo = (id) => {
        document.getElementById(id).scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <div id="hero">
            <div className="info-hero">
                <h1>Brandon Luis Yáñez Ponce</h1>
                <h2>Desarrollador Front-End Junior</h2>
                <p>Soy estudiante de tercer año en la carrera <strong>Ingeniería en Informática</strong> y me gusta aprender desarrollando cualquier tipo de App de forma autodidacta</p>
            </div>

            <div className="buttons-hero">
                <button onClick={() => scrollTo('proyectos')}>Ver proyectos</button>
                <button onClick={() => scrollTo('contacto')}>Contacto</button>
            </div>

            <div>
                <img className="photo-hero" src="src\assets\pfp.png" alt="Brandon Yañez"/>
            </div>
        </div>
    )
}

export default Hero