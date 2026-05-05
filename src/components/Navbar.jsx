import { useTheme } from "../context/ThemeContext"

function Navbar() {
    const { darkMode, toggleTheme } = useTheme()

    return (
        <nav>
            <span>Portfolio</span>
            <button onClick={toggleTheme}>
                {darkMode ? 'Claro' : 'Oscuro'}
            </button>
        </nav>
    )
}

export default Navbar