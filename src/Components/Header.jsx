import { Link } from "react-router-dom";

function Header(){
    return (
        <header>
            <h1><Link to="/" reloadDocument>Site Name</Link></h1>
            <nav>
                <ul>
                    <li>Stories</li>
                    <li><Link to="/login" reloadDocument>Login</Link></li>
                </ul>
            </nav>
        </header>
    );
}

export default Header;