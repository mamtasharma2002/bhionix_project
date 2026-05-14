import { Link, useLocation } from 'react-router-dom';
import Footer from '../components/Footer.jsx';
import Navigation from '../components/Navigation.jsx';

export default function SuccessPage() {
  const { state } = useLocation();
  const applicantName = state?.applicantName || 'future student';
  const program = state?.program || 'your selected program';

  return (
    <div className="app-shell">
      <Navigation />
      <main className="success-page">
        <section className="success-card">
          <span className="eyebrow">Application Received</span>
          <h1>Thank you, {applicantName}.</h1>
          <p>
            Your enquiry for <strong>{program}</strong> has been submitted successfully. Our admissions team will contact
            you with counselling details and next steps.
          </p>
          <div className="success-card__actions">
            <Link className="button button--primary" to="/">
              Back to Home
            </Link>
            <Link className="button button--ghost" to="/#admissions">
              Submit Another Enquiry
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
