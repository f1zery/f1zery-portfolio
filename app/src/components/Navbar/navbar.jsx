import './Navbar.css'

function Navbar() {
    return (
        <nav className='navbar'>
            <div className="navbar-logo">
                f1zery.exe <span className='cursor'>▮</span>
            </div>

            <div className="navbar-navigation">
                <a href="#">[ home ]</a>
            </div>
        </nav>
    )
}

export default Navbar