function Contacto() {
    const contacts = [
        {
            id: 1,
            name: 'Email',
            link: 'mailto:brandon.y.p17@gmail.com'
        },
        {
            id: 2,
            name: 'LinkedIn',
            link: 'https://www.linkedin.com/in/brandon-yañez-ponce/'
        },
        {
            id: 3,
            name: 'GitHub',
            link: 'https://github.com/BrandonLYP'
        }
    ]

    return (
        <div id="contacto">
            <h2>Contacto</h2>
            <p>Si tienes interés en contactarme, aquí dejo mis datos.</p>
            <div className="contacto-text">
                <ul>
                    {contacts.map(contact => {
                    return <li key={contact.id}>
                        <a target="_blank" href={contact.link}>{contact.name}</a>
                        {contact.id === 1 && ' - brandon.y.p17@gmail.com'}
                    </li>
                    })}
                </ul>
            </div>
        </div>
    )
}

export default Contacto