import { FaRegStar } from "react-icons/fa";
import portraitImg from "./assets/niga.png";
import girlImg from "./assets/girl.png";
import "./Testimonials.css";

const testimonials = [
  {
    name: "Michael Chen",
    rating: "4.5",
    avatar: portraitImg,
    quote:
      '"Working with this team has been a game-changer for our business. Their strategic insights and commitment to excellence helped us streamline operations and achieve measurable growth in a short period of time."',
    position: "previous",
  },
  {
    name: "Michael Chen",
    rating: "5",
    avatar: portraitImg,
    quote:
      '"Working with this team has been a game-changer for our business. Their strategic insights and commitment to excellence helped us streamline operations and achieve measurable growth in a short period of time."',
    position: "active",
  },
  {
    name: "Sarah",
    rating: "4.8",
    avatar: girlImg,
    quote:
      '"The professionalism, expertise, and attention to detail exceeded our expectations. They took the time to understand our challenges and delivered solutions that created real value for our organization."',
    position: "next",
  },
];

function Testimonials() {
  return (
    <section className="testimonials-page" aria-label="Testimonials">
      <h2 className="testimonials-page__title">Testimonials</h2>

      <div className="testimonials-page__viewport">
        {testimonials.map((testimonial) => (
          <article
            className={`testimonials-page__card testimonials-page__card--${testimonial.position}`}
            key={`${testimonial.name}-${testimonial.rating}`}
          >
            <div className="testimonials-page__topline">
              <div className="testimonials-page__person">
                <img src={testimonial.avatar} alt="" />
                <h3>{testimonial.name}</h3>
              </div>

              <div
                className="testimonials-page__rating"
                aria-label={`${testimonial.rating} out of 5`}
              >
                <FaRegStar aria-hidden="true" />
                <span>{testimonial.rating}</span>
              </div>
            </div>

            <p>{testimonial.quote}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;
