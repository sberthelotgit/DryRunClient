import React from 'react'
import "./NavBar.css"

const NavBar: React.FC = () => {
    return (
        <header className="nav-bar-container">
            <div className="brand-stack">
                <span className="brand-kicker">Dry Run Client</span>
                <span className="brand-title">Run Tracker</span>
            </div>
            <span className="brand-caption">Capture, browse, and filter your latest runs.</span>
        </header>
    )
}

export default NavBar