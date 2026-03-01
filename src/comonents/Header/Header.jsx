import { Link } from 'react-router-dom';
import './Header.css';

function Header() {
  return (
    <header className="header">
      <h1>My Header</h1>
      <Link to="/">Home</Link>
      <Link to="/register">Register</Link>
    </header>
  );
}

export default Header;
