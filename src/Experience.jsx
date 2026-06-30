const experience = [
  {
    company: "Company Name",
    location: "Gurugram, India",
    date: "Jun 2021 - Jun 2022",
    role: "Front End Developer",
    desc: "As a Front-End Developer, I have designed and developed responsive, user-friendly websites and web applications using modern technologies such as HTML, CSS, JavaScript, React, and Bootstrap. I collaborate closely with designers and stakeholders to transform concepts into interactive digital experiences that are visually appealing and highly functional. My experience includes optimizing website performance, ensuring cross-browser compatibility, implementing responsive layouts, and creating clean, maintainable code. I am passionate about delivering seamless user experiences that improve engagement and support business goals.",
  },
  {
    company: "Company Name",
    location: "Gurugram, India",
    date: "Dec 2022 - Jan 2024",
    role: "UI UX Designer",
    desc: "As a UI Designer, I create visually engaging and intuitive digital interfaces that enhance user interaction and brand identity. My experience includes designing websites, mobile applications, dashboards, and digital products with a strong focus on usability, consistency, and modern design principles. I develop wireframes, mockups, and high-fidelity prototypes while ensuring every design is responsive, accessible, and aligned with business objectives. My goal is to craft clean and impactful interfaces that deliver seamless user experiences and drive user engagement.",
  },
  {
    company: "Company Name",
    location: "Gurugram, India",
    date: "Jan 2024 - Present",
    role: "Graphic Designer",
    desc: "I specialize in creating impactful visual designs that help brands communicate their message effectively. I have experience designing a wide range of creative assets, including brand identities, marketing materials, social media graphics, and promotional content for businesses across various industries. My focus is always on delivering visually compelling designs.",
  },
];

function Experience() {
  return (
    <section className="px-[22px] py-9 text-[#09000f] md:px-10 md:py-[52px]">
      <h2 className="mb-9 text-center text-[28px] font-bold leading-tight text-[#0c0710] md:mb-[58px] md:text-[36px]">
        My Work Experience
      </h2>

      <div className="grid gap-y-[30px] md:gap-y-[38px]">
        {experience.map((item, index) => (
          <div
            key={`${item.role}-${item.date}`}
            className="relative grid grid-cols-[36px_minmax(0,1fr)] gap-x-4 gap-y-2.5 md:grid-cols-[minmax(210px,0.78fr)_minmax(150px,0.43fr)_44px_minmax(0,1.24fr)] md:gap-x-6"
          >
            <div className="col-start-2 md:col-start-1">
              <h3 className="m-0 text-[20px] font-semibold leading-tight text-[#0b0710] md:text-[25px]">
                {item.company}
              </h3>
              <p className="mt-3.5 text-[16px] leading-tight text-[#09000f]/65 md:text-[22px]">
                {item.location}
              </p>
            </div>

            <p className="col-start-2 m-0 whitespace-nowrap text-left text-[16px] leading-tight text-[#09000f]/65 md:col-start-2 md:pt-[3px] md:text-right md:text-[21px]">
              {item.date}
            </p>

            <div
              className={`
                relative col-start-1 row-start-1 row-span-3 flex w-9 justify-center
                md:col-start-3 md:row-start-1 md:row-span-1 md:w-11
                ${index !== experience.length - 1 ? "after:absolute after:left-1/2 after:top-[30px] after:-bottom-[30px] after:-translate-x-1/2 after:border-l-2 after:border-dashed after:border-[#df35ff] md:after:top-[31px] md:after:-bottom-[38px]" : ""}
              `}
              aria-hidden="true"
            >
              <span className="relative z-10 block h-[30px] w-[30px] rounded-full border-4 border-[#df35ff] bg-[#f8efff] shadow-[inset_0_0_0_4px_#f8efff] md:h-[34px] md:w-[34px] md:border-[5px] md:shadow-[inset_0_0_0_5px_#f8efff]" />
            </div>

            <div className="col-start-2 max-w-none md:col-start-4 md:max-w-[650px]">
              <h3 className="m-0 text-[20px] font-bold leading-tight text-[#df35ff] md:text-[26px]">
                {item.role}
              </h3>
              <p className="mt-3.5 text-[15px] leading-[1.36] text-[#09000f]/70 md:text-[18px]">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experience;
