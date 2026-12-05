import { Link } from "react-router";

const Header = () => {
    return (
   <header>
    <Link to="/">TwinFolio</Link>
    <nav>
        
        <Link to="/0/0/0">Conflux</Link>
        <Link to="/1/0/0">Greater Mankind</Link>
    </nav>
   </header>
    )
}

export default Header;