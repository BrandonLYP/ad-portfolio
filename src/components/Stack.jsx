function Stack() {
    const tecnologias = [
        { categoria: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'React'] },
        { categoria: 'Herramientas', items: ['Git', 'GitHub', 'Vite'] },
        { categoria: 'Backend / Otros', items: ['Java', 'Spring Boot', 'SQL'] },
    ]

    return (
        <div id='stack'>
            <h2>Stack</h2>

            <div className="lista-stack">
                {tecnologias.map((tecnologia, index) => (
                    <div key={index}>
                        <h3>{tecnologia.categoria}</h3>
                        <ul>
                            {tecnologia.items.map((item, i) => (
                            <li key={i}>{item}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
        
    )
}

export default Stack