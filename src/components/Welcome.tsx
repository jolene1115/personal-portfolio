export default function Welcome() {
  return (
    <div className="welcome-intro">
      <p className="welcome-label">
        <span aria-hidden="true">✧</span> HELLO, I'M
      </p>
      <h1>Jolene Kwan</h1>
      <p className="welcome-majors">
        Software Engineering &amp; Business Information Management
      </p>
      <p className="welcome-university">University of California, Irvine</p>
      <p className="welcome-tagline">
        Exploring the intersection of technology, engineering, and business.
      </p>
      <div className="welcome-actions">
        <a href="https://www.linkedin.com/in/jolene-k/" target="_blank" rel="noopener noreferrer">
          LinkedIn <span aria-hidden="true">↗</span>
        </a>
      </div>
      <p className="welcome-hint">Explore the desktop to get to know me.</p>
    </div>
  )
}
