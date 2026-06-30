import "./Services.css";

const services = [
  {
    title: "UI / UX Design",
    description:
      "I specialize in creating intuitive and engaging digital experiences through user-centered UI/UX design. I have experience designing websites, web applications, and mobile interfaces across a variety of industries, from startups to established businesses. My focus is always on understanding user needs, simplifying complex interactions.",
  },
  {
    title: "Web Design",
    description:
      "I specialize in developing websites using modern technologies that allow for easy customization and responsive design. I have experience building websites for a variety of industries, from small businesses to large corporations. My focus is always on creating functional and smooth websites that generate traffic.",
  },
  {
    title: "Graphic Design",
    description:
      "I specialize in creating impactful visual designs that help brands communicate their message effectively. I have experience designing brand identities, marketing materials, social media graphics, and promotional content for businesses across various industries.",
  },
];

export default function Services() {
  return (
    <section className="services">
      <h1 className="services__title">My Services</h1>

      <div className="cards">
        {services.map((service, index) => (
          <article className="card" key={index}>
            <h2 className="card__heading">{service.title}</h2>

            <p className="card__body">{service.description}</p>

            <button className="card__arrow" aria-label={service.title}>
              <svg viewBox="0 0 24 24">
                <path
                  d="M7 17L17 7M17 7H8M17 7v9"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </article>
        ))}
      </div>

      <div className="dots">
        <button className="dot is-active"></button>
        <button className="dot"></button>
        <button className="dot"></button>
        <button className="dot"></button>
      </div>
    </section>
  );
}
