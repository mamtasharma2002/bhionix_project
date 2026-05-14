import { useEffect, useMemo, useState } from 'react';
import AnimatedSection from '../components/AnimatedSection.jsx';
import AdmissionForm from '../components/AdmissionForm.jsx';
import Chip from '../components/Chip.jsx';
import Footer from '../components/Footer.jsx';
import InteractiveCard from '../components/InteractiveCard.jsx';
import Modal from '../components/Modal.jsx';
import Navigation from '../components/Navigation.jsx';
import { useToggleGroup } from '../hooks/useToggleGroup.js';
import {
  achievementStats,
  campusMoments,
  heroStats,
  newsItems,
  rankings,
  reasons,
  recruiters,
  researchLabs,
  stories,
  storyCategories,
  testimonialGroups,
  testimonials,
  updates,
} from '../data/siteContent.js';

function createModalItem(title, body, meta) {
  return { title, body, meta };
}

export default function HomePage() {
  const [modalItem, setModalItem] = useState(null);
  const { activeItem: activeStoryCategory, options: storyOptions, toggleItem: toggleStoryCategory } = useToggleGroup(storyCategories);
  const {
    activeItem: activeTestimonialGroup,
    options: testimonialOptions,
    toggleItem: toggleTestimonialGroup,
  } = useToggleGroup(testimonialGroups, 'students');

  const visibleStories = useMemo(
    () => stories.filter((story) => activeStoryCategory === 'All' || story.category === activeStoryCategory),
    [activeStoryCategory],
  );
  const featuredStory = useMemo(() => visibleStories.find((story) => story.featured) || visibleStories[0], [visibleStories]);
  const secondaryStories = useMemo(
    () => visibleStories.filter((story) => story.id !== featuredStory?.id),
    [featuredStory, visibleStories],
  );
  const visibleTestimonials = useMemo(
    () => testimonials.filter((testimonial) => testimonial.group === activeTestimonialGroup),
    [activeTestimonialGroup],
  );

  useEffect(() => {
    if (window.location.hash) {
      document.querySelector(window.location.hash)?.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  function scrollToSection(target) {
    document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function downloadBrochure() {
    const brochure = [
      'Sanskriti University Brochure 2025',
      'Programs: Engineering, Management, Agriculture, Medical Sciences, Law, Humanities',
      'Highlights: 95% placements, 300+ recruiters, 30+ international collaborations',
      'Admissions: Complete the enquiry form on the website to receive counselling support.',
    ].join('\n');
    const url = URL.createObjectURL(new Blob([brochure], { type: 'text/plain' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'sanskriti-university-brochure.txt';
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="app-shell">
      <Navigation />
      <main>
        <section className="hero" id="about">
          <div className="hero__content">
            <h1>
              Crafting&nbsp;<span>Visionaries</span>
            </h1>
            <p>
              An ecosystem of excellence where cutting-edge research meets creative freedom. Redefine what is possible
              with our interdisciplinary approach.
            </p>
            <div className="hero__actions">
              <button className="button" type="button" onClick={() => scrollToSection('academics')}>
                View Programs
              </button>
            </div>
            <div className="stat-row">
              {heroStats.map((stat) => (
                <div key={stat.label} className="stat">
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
          <AdmissionForm />
        </section>

        <AnimatedSection className="logo-strip">
          <span>Trusted by industry leaders:</span>
          {['Google', 'Microsoft', 'Amazon', 'Tesla', 'NASA'].map((company) => (
            <button
              key={company}
              type="button"
              onClick={() =>
                setModalItem(createModalItem(company, `${company} is part of the recruiter and innovation ecosystem highlighted by SU.`, 'Partner'))
              }
            >
              {company}
            </button>
          ))}
        </AnimatedSection>

        <AnimatedSection className="rankings">
          {rankings.map((ranking, index) => (
            <InteractiveCard
              key={ranking.label}
              className={`ranking-card ranking-card--${index + 1}`}
              label={`View ${ranking.value}`}
              onClick={() => setModalItem(createModalItem(ranking.value, ranking.label, 'Recognition'))}
            >
              <span className="ranking-card__icon" aria-hidden="true" />
              <span className="ranking-card__copy">
                <strong>{ranking.value}</strong>
                <span>{ranking.label}</span>
              </span>
            </InteractiveCard>
          ))}
        </AnimatedSection>

        <AnimatedSection className="story-showcase" id="academics">
          <div className="story-showcase__header">
            <h2>
              Stories & <span>Highlights.</span>
            </h2>
            <div className="chip-row story-showcase__filters">
              {storyOptions.map((category) => (
                <Chip key={category} isActive={activeStoryCategory === category} onClick={() => toggleStoryCategory(category)}>
                  {category}
                </Chip>
              ))}
            </div>
          </div>
          <div className={`story-layout ${secondaryStories.length === 0 ? 'story-layout--single' : ''}`}>
            {featuredStory ? (
              <InteractiveCard
                className={`story-feature-card story-media--${featuredStory.id}`}
                label={`Read ${featuredStory.title}`}
                onClick={() => setModalItem(createModalItem(featuredStory.title, featuredStory.excerpt, `${featuredStory.date} / ${featuredStory.category}`))}
              >
                <div className="story-feature-card__content">
                  <div className="story-meta">
                    <span>{featuredStory.featured ? 'Featured' : featuredStory.category}</span>
                    <small>{featuredStory.date}</small>
                  </div>
                  <h3>{featuredStory.title}</h3>
                  <p>{featuredStory.excerpt}</p>
                </div>
              </InteractiveCard>
            ) : null}
            {secondaryStories.length > 0 ? (
              <div className="story-list">
                {secondaryStories.map((story) => (
                  <InteractiveCard
                    key={story.id}
                    className="story-list-card"
                    label={`Read ${story.title}`}
                    onClick={() => setModalItem(createModalItem(story.title, story.excerpt, `${story.date} / ${story.category}`))}
                  >
                    <span className={`story-list-card__image story-media--${story.id}`} aria-hidden="true" />
                    <div>
                      <div className="story-list-card__meta">
                        <span>{story.category}</span>
                        <small>{story.date}</small>
                      </div>
                      <h3>{story.title}</h3>
                      <strong>Read more -&gt;</strong>
                    </div>
                  </InteractiveCard>
                ))}
              </div>
            ) : null}
          </div>
        </AnimatedSection>

        <AnimatedSection className="updates-metrics-section" id="admissions">
          <div className="updates-metrics-section__inner">
            <div className="updates-panel">
              <div className="updates-title">
                <span className="updates-title__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" role="img">
                    <path d="M12 22a2.6 2.6 0 0 0 2.4-1.6H9.6A2.6 2.6 0 0 0 12 22Zm7-5-1.7-2.1V10a5.3 5.3 0 0 0-4-5.1V3.7a1.3 1.3 0 0 0-2.6 0v1.2a5.3 5.3 0 0 0-4 5.1v4.9L5 17v1h14v-1Z" />
                  </svg>
                </span>
                <div>
                  <h2>Latest Updates</h2>
                  <p>Stay informed with campus news</p>
                </div>
              </div>
              <div className="timeline-list">
                {updates.map((update, index) => (
                  <InteractiveCard
                    key={update.title}
                    className={`timeline-card timeline-card--${index + 1}`}
                    label={`Open ${update.title}`}
                    onClick={() =>
                      setModalItem(
                        createModalItem(
                          update.title,
                          `Category: ${update.type}. Published on ${update.date}.`,
                          update.isNew ? 'New' : update.type,
                        ),
                      )
                    }
                  >
                    <span className="timeline-card__dot" aria-hidden="true" />
                    <div>
                      <p className="timeline-card__date">
                        {update.date}
                        {update.isNew ? <b>NEW</b> : null}
                      </p>
                      <h3>{update.title}</h3>
                      <small>{update.type}</small>
                    </div>
                  </InteractiveCard>
                ))}
              </div>
            </div>

            <div className="metrics-panel" id="placement">
              <span className="eyebrow">Why Choose Us</span>
              <h2>
                Excellence in <span>Every Number</span>
              </h2>
              <p>Our commitment to quality education reflects in our achievements. Join a community that strives for greatness.</p>
              <div className="stat-grid">
                {achievementStats.map((stat, index) => (
                  <InteractiveCard
                    key={stat.label}
                    className={`metric-card metric-card--${index + 1}`}
                    label={`View ${stat.label}`}
                    onClick={() => setModalItem(createModalItem(stat.label, `${stat.value} is one of SU's current headline outcomes.`, 'Achievement'))}
                  >
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </InteractiveCard>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection className="recruiter-section">
          <div className="recruiter-section__inner">
            <span className="eyebrow">Our Top Recruiters</span>
            <div className="recruiter-grid">
              {recruiters.map((recruiter) => (
                <button
                  key={recruiter}
                  type="button"
                  onClick={() => setModalItem(createModalItem(recruiter, `${recruiter} recruits from Sanskriti University programs.`, 'Recruiter'))}
                >
                  {recruiter}
                </button>
              ))}
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection className="why-section" id="international">
          <div className="why-section__heading">
            <h2>Why Choose Sanskriti?</h2>
            <p>Focus on holistic development, global exposure, and industry-aligned curriculum makes us the preferred choice.</p>
          </div>
          <div className="why-card-grid">
            <article className="reason-card">
              <h3>Top Reasons To Join SU</h3>
              <ul>
                {reasons.map((reason) => (
                  <li key={reason}>
                    <button
                      type="button"
                      onClick={() => setModalItem(createModalItem(reason, 'This pillar shapes the student experience at SU.', 'Reason to join'))}
                    >
                      <span aria-hidden="true" />
                      {reason}
                    </button>
                  </li>
                ))}
              </ul>
              <button className="button button--primary button--full" type="button" onClick={downloadBrochure}>
                Download Brochure
              </button>
            </article>
            <InteractiveCard
              className="why-feature-card why-feature-card--global"
              label="Explore international ties"
              onClick={() => setModalItem(createModalItem('30+ International Ties', 'Collaborations with foreign universities support exchange programs.', 'Global exposure'))}
            >
              <span className="why-feature-card__image" aria-hidden="true" />
              <div className="why-feature-card__body">
                <span className="why-feature-card__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 0c2.2 2.3 3.3 5.3 3.3 9S14.2 18.7 12 21m0-18C9.8 5.3 8.7 8.3 8.7 12s1.1 6.7 3.3 9M4 12h16" />
                  </svg>
                </span>
                <h3>30+ International Ties</h3>
                <p>Collaborations with foreign universities for student exchange programs.</p>
              </div>
            </InteractiveCard>
            <InteractiveCard
              className="why-feature-card why-feature-card--pedagogy"
              label="Explore pedagogy"
              onClick={() => setModalItem(createModalItem('Interactive Pedagogy', 'Project-based learning and case studies make classroom learning practical.', 'Academics'))}
            >
              <span className="why-feature-card__image" aria-hidden="true" />
              <div className="why-feature-card__body">
                <span className="why-feature-card__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M8 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM4 20a4 4 0 0 1 8 0m0 0a4 4 0 0 1 8 0" />
                  </svg>
                </span>
                <h3>Interactive Pedagogy</h3>
                <p>Project-based learning and case studies for practical understanding.</p>
              </div>
            </InteractiveCard>
          </div>
        </AnimatedSection>

        <AnimatedSection className="research-section" id="research">
          <div className="research-heading">
            <h2>
              Cutting Edge <span>Research.</span>
            </h2>
            <p>
              We push the boundaries of knowledge. Our interdisciplinary approach fosters collaboration between brilliant
              minds to solve global challenges.
            </p>
          </div>
          <div className="research-metrics">
            {[
              { value: '2,500+', label: 'Research Papers', icon: 'document' },
              { value: '2,700+', label: 'Patents Filed', icon: 'idea' },
              { value: '30+', label: 'Books Published', icon: 'book' },
              { value: '12M+', label: 'Research Grants', icon: 'globe' },
            ].map((metric) => (
              <InteractiveCard
                key={metric.label}
                className="research-metric-card"
                label={`View ${metric.label}`}
                onClick={() => setModalItem(createModalItem(metric.value, metric.label, 'Research metric'))}
              >
                <span className={`research-metric-card__icon research-metric-card__icon--${metric.icon}`} aria-hidden="true" />
                <strong>{metric.value}</strong>
                <small>{metric.label}</small>
              </InteractiveCard>
            ))}
          </div>
          <div className="research-lab-layout">
            {researchLabs
              .filter((lab) => lab.title === 'Advanced AI & Robotics')
              .map((lab) => (
                <InteractiveCard
                  key={lab.title}
                  className="research-lab-card research-lab-card--featured research-lab-card--ai"
                  label={`Open ${lab.title}`}
                  onClick={() => setModalItem(createModalItem(lab.title, lab.body, 'Research lab'))}
                >
                  <span className="research-lab-card__icon" aria-hidden="true" />
                  <h3>{lab.title}</h3>
                  <p>{lab.body}</p>
                </InteractiveCard>
              ))}
            <div className="research-lab-stack">
              {researchLabs
                .filter((lab) => lab.title !== 'Advanced AI & Robotics')
                .map((lab) => (
                  <InteractiveCard
                    key={lab.title}
                    className={`research-lab-card research-lab-card--${lab.title === 'Bio-Genetics' ? 'bio' : 'quantum'}`}
                    label={`Open ${lab.title}`}
                    onClick={() => setModalItem(createModalItem(lab.title, lab.body, 'Research lab'))}
                  >
                    <h3>{lab.title}</h3>
                    <p>{lab.body}</p>
                  </InteractiveCard>
                ))}
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection className="campus-media-section" id="life">
          <div className="campus-media-grid">
            <div>
              <h2>Chancellor's Desk</h2>
              <article className="chancellor-card">
                <div className="chancellor-card__header">
                  <span className="chancellor-card__avatar" aria-hidden="true" />
                  <div>
                    <h3>Dr. Sachin Gupta</h3>
                    <p className="role">Chancellor</p>
                  </div>
                  <span className="chancellor-card__quote" aria-hidden="true">
                    ""
                  </span>
                </div>
                <blockquote>
                  "Our mission is to create an environment that fosters intellectual curiosity and encourages students to
                  challenge the status quo. We are committed to excellence in education and research."
                </blockquote>
              </article>
            </div>
            <div className="news-panel">
              <h2>In The News</h2>
              <div className="news-list">
                {newsItems.map((item, index) => (
                  <InteractiveCard
                    key={item.title}
                    className={`press-card press-card--${index + 1}`}
                    label={`Read ${item.title}`}
                    onClick={() => setModalItem(createModalItem(item.title, `${item.source} / ${item.date}`, 'Press mention'))}
                  >
                    <span className="press-card__image" aria-hidden="true" />
                    <div className="press-card__body">
                      <small>{item.source}</small>
                      <h3>{item.title}</h3>
                      <span>{item.date}</span>
                    </div>
                  </InteractiveCard>
                ))}
              </div>
            </div>
          </div>

          <div className="life-section">
            <h2>Life @ SU</h2>
            <div className="moment-grid">
              {campusMoments.map((moment, index) => (
                <InteractiveCard
                  key={moment}
                  className={`moment-card moment-card--${index + 1}`}
                  label={`View ${moment}`}
                  onClick={() => setModalItem(createModalItem(moment, 'Explore the energy, celebration, and community life at SU.', 'Campus life'))}
                >
                  <span className="moment-card__play" aria-hidden="true" />
                  <strong>{moment}</strong>
                </InteractiveCard>
              ))}
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection className="testimonial-section">
          <div className="testimonial-section__header">
            <div className="section-heading">
              <span className="eyebrow">Testimonials</span>
              <h2>
                Stories of <span>Transformation</span>
              </h2>
              <p>Hear from the people who make Sanskriti University a vibrant community of learners and achievers.</p>
            </div>
            <div className="chip-row testimonial-section__tabs">
              {testimonialOptions.map((group) => (
                <Chip key={group} isActive={activeTestimonialGroup === group} onClick={() => toggleTestimonialGroup(group)}>
                  {group}
                </Chip>
              ))}
            </div>
          </div>
          <div className="testimonial-grid">
            {visibleTestimonials.map((testimonial) => (
              <InteractiveCard
                key={testimonial.name}
                className="testimonial-card"
                label={`Read testimonial from ${testimonial.name}`}
                onClick={() => setModalItem(createModalItem(testimonial.name, testimonial.quote, testimonial.detail))}
              >
                <span
                  className="testimonial-card__avatar"
                  style={{ backgroundImage: `url(${testimonial.avatar})` }}
                  aria-hidden="true"
                />
                <span className="testimonial-card__quote" aria-hidden="true">
                  &rdquo;
                </span>
                <span className="testimonial-card__stars" aria-label="5 star rating">
                  ★★★★★
                </span>
                <p>"{testimonial.quote}"</p>
                <span className="testimonial-card__person">
                  <strong>{testimonial.name}</strong>
                  <small>{testimonial.detail}</small>
                </span>
              </InteractiveCard>
            ))}
          </div>
        </AnimatedSection>
      </main>
      <Footer />
      <Modal item={modalItem} onClose={() => setModalItem(null)} />
    </div>
  );
}
