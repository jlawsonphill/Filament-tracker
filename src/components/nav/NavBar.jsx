import { Link, useNavigate } from "react-router-dom"
import { useState } from "react" // 1. Import useState

export const NavBar = () => {
    // 2. Create a variable to track if the menu is open or closed
    const [isOpen, setIsOpen] = useState(false)

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-primary mb-5">
            <div className="container-fluid">
                <Link className="navbar-brand" to="/">Filament Tracker</Link>
                
                {/* 3. The Toggle Button */}
                <button 
                    className="navbar-toggler" 
                    type="button" 
                    // When clicked, flip the state (True -> False, False -> True)
                    onClick={() => setIsOpen(!isOpen)}
                    aria-controls="navbarColor01" 
                    aria-expanded={isOpen} 
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* 4. The Menu Links */}
                <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`} id="navbarColor01">
                    <ul className="navbar-nav me-auto">
                        <li className="nav-item">
                            <Link className="nav-link active" to="/" onClick={() => setIsOpen(false)}>My Inventory</Link>
                        </li>
                        <li className="nav-item">
                            {/* <Link className="nav-link" to="/filaments/create">Add Filament</Link> */}
                        </li>
                    </ul>
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item">
                            <Link 
                                className="nav-link" 
                                to="/login" 
                                replace 
                                onClick={() => {
                                    setIsOpen(false)
                                    localStorage.removeItem("filament_user")
                                }}
                            >
                                Logout
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    )
}