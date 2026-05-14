import sanskritiLogo from '../assets/sanskriti-university-logo.png';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__content">
        <img className="footer__logo" src={sanskritiLogo} alt="Sanskriti University" />
        <p className="footer__description">
          Sanskriti University is dedicated to excellence in teaching, learning, and research, and to developing leaders
          who make a difference globally.
        </p>
      </div>
      <p className="footer__copyright">&copy; 2025 Sanskriti University. All Rights Reserved.</p>
    </footer>
  );
}
