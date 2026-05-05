function ProyectoCard({ nombre, descripcion, stack, demo, repo }) {

    return (
        <article>
            <h3>{nombre}</h3>
            <p>{descripcion}</p>
            <ul>
                {stack.map((item, i) => (
                    <li key={i}>{item}</li>
                ))}
            </ul>
            <div>
                <a href={demo} target="_blank">Demo</a>
            </div>
            <div>
                <a href={repo} target="_blank">Repositorio Git</a>
            </div>
        </article>
    )
}

export default ProyectoCard