function Footer() {
  return (
    <section className="py-24 text-center" id="contact">
      <h2
        className="
        text-5xl
        md:text-7xl
        font-light
        leading-tight
        "
      >
        Interested in
        <br />
        working together?
      </h2>

      <button 
        className="
        mt-10
        bg-fuchsia-500
        px-8
        py-3
        rounded-full
        "
        
      >
       <a href="tel:+91-9671668354" className="text-white  text-[inherit]">
         Let's Talk &#8599;
       </a>
      </button>

      <div
        className="
        flex
        justify-between
        mt-24
        px-6
        text-gray-400
        text-sm
        "
      >
        <p>&copy;2026 - All Rights Reserved</p>
        <p>Available for freelance work</p>
      </div>
    </section>
  );
}

export default Footer;
