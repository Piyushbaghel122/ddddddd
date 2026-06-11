import { Link } from "react-router-dom";
import ProfileMenu from "../Profile/ProfileMenu";
import "./courses.scss";

const courses = [
  {
    title: "Product Development Masterclass",
    tags: ["Development", "System Design", "Projects"],
    price: "Rs.4,999",
    oldPrice: "Rs.12,000",
    discount: "58% OFF",
    art: "art-one",
    live: true,
  },
  {
    title: "Data Analytics & Automation",
    tags: ["Python", "Analytics", "Excel"],
    price: "Rs.2,499",
    oldPrice: "Rs.5,999",
    discount: "58% OFF",
    art: "art-two",
  },
  {
    title: "2.0 Job Ready AI Powered Cohort",
    tags: ["Websites", "DSA", "AI"],
    price: "Rs.5,999",
    oldPrice: "Rs.14,999",
    discount: "60% OFF",
    art: "art-three",
    live: true,
  },
  {
    title: "Java & DSA Domination",
    tags: ["JAVA", "Logic Building", "Deep Learning"],
    price: "Rs.4,236",
    oldPrice: "Rs.10,000",
    discount: "57.64% OFF",
    art: "art-one",
  },
  {
    title: "Aptitude & Reasoning for Campus Placements",
    tags: ["Placement Focused", "Aptitude", "Deep Learning"],
    price: "Rs.932",
    oldPrice: "Rs.2,000",
    discount: "53.4% OFF",
    art: "art-two",
  },
  {
    title: "Full Stack Career Accelerator",
    tags: ["MERN", "Projects", "Placement"],
    price: "Rs.3,499",
    oldPrice: "Rs.8,000",
    discount: "56% OFF",
    art: "art-three",
  },
];

const strengths = [
  "Highly Affordable, No Quality Cuts",
  "Project-Based, Skill-First Learning",
  "Continuously Updated With Industry Trends",
  "Internal Hackathons, Challenges & Face-Offs",
  "Industry-Relevant, Job-Oriented Curriculum",
];

const weaknesses = [
  "High Fees With Compromised Quality",
  "Theory-Centric Learning",
  "Outdated, Static Curriculum",
  "No Competitive Learning Environment",
  "Limited Practical Exposure",
];

function Brand() {
  return (
    <span className="courses-brand">
      <span className="courses-brand-mark">
        <i />
        <i />
        <i />
      </span>
      <span className="courses-brand-line" />
      <strong>
        Sheryians
        <br />
        Coding School
      </strong>
    </span>
  );
}

export default function CoursesPage() {
  return (
    <main className="courses-page">
      <header className="courses-header">
        <Link to="/" aria-label="Back to home">
          <Brand />
        </Link>
        <nav aria-label="Main navigation">
          <Link to="/">Home</Link>
          <Link className="active" to="/courses">Courses</Link>
          <a href="#comparison">Bootcamp</a>
          <Link to="/login">Classroom</Link>
          <Link to="/request-callback">Request Callback</Link>
        </nav>
        <ProfileMenu />
      </header>

      <section className="courses-catalog">
        <div className="courses-grid-lines" aria-hidden="true" />
        <div className="courses-heading">
          <span>COURSES</span>
          <h1>
            Level Up Your Coding Skills With
            <br />
            Expert-Led Courses
          </h1>
        </div>

        <div className="courses-card-grid">
          {courses.map((course) => (
            <article className="catalog-card" key={course.title}>
              <div className="catalog-dots"><i /><i /><i /></div>
              <div className={`catalog-art ${course.art}`}>
                {course.live ? <span>● LIVE</span> : null}
              </div>
              <div className="catalog-tags">
                {course.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
              <h2>{course.title}</h2>
              <div className="catalog-price">
                <p>Price <strong>{course.price}</strong> <del>{course.oldPrice}</del></p>
                <span>{course.discount}</span>
              </div>
              <Link to="/request-callback">Check Course <b>→</b></Link>
            </article>
          ))}
        </div>
      </section>

      <section className="courses-comparison" id="comparison">
        <div className="courses-heading">
          <span>COMPARISON</span>
          <h1>
            What Sets Sheryians *Apart* From
            <br />
            Other Coders
          </h1>
        </div>

        <div className="comparison-panel">
          <article className="comparison-side positive">
            <Brand />
            <ul>
              {strengths.map((item) => (
                <li key={item}><span>✓</span>{item}</li>
              ))}
            </ul>
          </article>
          <article className="comparison-side negative">
            <h2><span>▱</span> Others</h2>
            <ul>
              {weaknesses.map((item) => (
                <li key={item}><span>×</span>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>
    </main>
  );
}
