import HobbyArt from './HobbyArt'
import { FolderSymbol } from './FolderIcon'
import './About.css'

const interests = [
  'Software Engineering',
  'Product Management',
  'Program Management',
  'Systems Engineering',
  'Technology Operations',
]

function Monogram() {
  return (
    <div className="about-portrait" aria-hidden="true">
      <svg viewBox="0 0 20 20" fill="white">
        <path d="M10 0Q11 9 20 10Q11 11 10 20Q9 11 0 10Q9 9 10 0" />
      </svg>
      JK
    </div>
  )
}

export default function About() {
  return (
    <article className="about">
      <header className="about-intro">
        <Monogram />
        <div>
          <h2>About me</h2>
          <p>Hello! I'm a second-year student at UC Irvine interested in technology, engineering, and business.</p>
          <p>Outside of class, I work in IT operations at UCI and am part of the Space Telescope Project.</p>
        </div>
      </header>

      <section>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"
          strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
          <path d="m1 9 11-6 11 6-11 6zM6 12v7q6 4 12 0v-7M23 9v7" />
        </svg>
        <div>
          <h3>Education</h3>
          <p className="about-school">University of California, Irvine</p>
          <ul>
            <li>B.S. Software Engineering</li>
            <li>B.S. Business Information Management</li>
          </ul>
        </div>
      </section>

      <section>
        <svg viewBox="-22 -22 44 44" aria-hidden="true">
          <FolderSymbol name="Extracurriculars" />
        </svg>
        <div>
          <h3>Professional interests</h3>
          <ul className="about-interests">
            {interests.map(interest => <li key={interest}>{interest}</li>)}
          </ul>
          <p className="about-status">Seeking Summer 2027 internship opportunities</p>
        </div>
      </section>

      <section className="about-personal">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"
          strokeLinejoin="round" aria-hidden="true">
          <path d="M12 21C9 18 2 14 2 8a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 6-7 10-10 13Z" />
        </svg>
        <h3>Beyond work &amp; school</h3>
        <HobbyArt />
      </section>
    </article>
  )
}
