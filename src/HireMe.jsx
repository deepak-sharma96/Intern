import girlImg from "./assets/girl2.png";
import { FiArrowUpRight } from "react-icons/fi";
import "./HireMe.css";

const hireStats = [
  {
    value: "450+",
    label: "Project Completed",
  },
  {
    value: "652+",
    label: "Happy Clients",
  },
];

function HireMe() {
  return (
    <section className="hire-me-section" id="hire-me">
      <div className="hire-me-visual">
        <img src={girlImg} alt="Hire Me" />
      </div>

      <div className="hire-me-content">
        <h2 className="hire-me-title">Why Hire me?</h2>

        <p className="hire-me-description">
          I bring a unique combination of creativity, design thinking, and
          technical expertise to every project. With experience in UI/UX design,
          graphic design, and front-end development, I can transform ideas into
          visually compelling and user-friendly digital experiences. I focus on
          understanding project goals, delivering high-quality work, and
          maintaining clear communication throughout the process. Whether it's
          designing an engaging interface, creating impactful visuals, or
          developing responsive websites, I am committed to providing solutions
          that not only look great but also drive meaningful results for
          businesses and their users.
        </p>

        <div className="hire-me-stats">
          {hireStats.map((stat) => (
            <div className="hire-me-stat" key={stat.label}>
              <h3 className="hire-me-stat-value">{stat.value}</h3>
              <p className="hire-me-stat-label">{stat.label}</p>
            </div>
          ))}
        </div>

        <button className="hire-me-button" type="button">
          <span>Hire Me</span>
          <FiArrowUpRight aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}

export default HireMe;
