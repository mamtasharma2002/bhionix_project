import { Link, useLocation, useNavigate } from 'react-router-dom';
import { navItems } from '../data/siteContent.js';
import sanskritiLogo from '../assets/sanskriti-university-logo.png';

export default function Navigation() {
  const navigate = useNavigate();
  const location = useLocation();

  function routeToSection(target) {
    if (location.pathname !== '/') {
      navigate(`/#${target}`);
      return;
    }

    document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.replaceState(null, '', `#${target}`);
  }

  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="Sanskriti University home">
        <img className="brand__logo" src={sanskritiLogo} alt="Sanskriti University" />
      </Link>
      <nav className="site-nav" aria-label="Primary navigation">
        {navItems.map((item) => (
          <button key={item.target} type="button" onClick={() => routeToSection(item.target)}>
            {item.label}
          </button>
        ))}
      </nav>
      <button className="button button--primary site-header__cta" type="button" onClick={() => routeToSection('admissions')}>
        Apply Now
      </button>
    </header>
  );
}
