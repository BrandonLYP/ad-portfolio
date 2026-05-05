import ProyectoCard from "./ProyectoCard"

function Proyectos() {
    const proyectos = [
        {
            id: 1,
            nombre: 'Bargaming E-commerce',
            descripcion: 'Tienda web de productos gaming con carrito, autenticación JWT y panel de administración.',
            stack: ['React', 'JavaScript', 'CSS', 'Spring Boot'],
            demo: 'https://radiant-croquembouche-f7af2d.netlify.app/',
            repo: 'https://github.com/BrandonLYP/ip-evaluacion1-fullstack2.git'
        },
        {
            id: 2,
            nombre: 'App de Series',
            descripcion: 'Buscador de series usando la API de TVMaze con detalle por serie y navegación con React Router.',
            stack: ['React', 'React Router', 'TVMaze API'],
            demo: 'https://ad-app-series.vercel.app/',
            repo: 'https://github.com/BrandonLYP/ad-app-peliculas'
        }
    ]

    return (
        <section id="proyectos">
            <h2>Proyectos</h2>
            {proyectos.map(({ id, nombre, descripcion, stack, demo, repo }) => (
                <ProyectoCard key={id} nombre={nombre} descripcion={descripcion} stack={stack} demo={demo} repo={repo}/>
            ))}
        </section>
    )
}

export default Proyectos