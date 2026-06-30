import heroImg from "./assets/niga.png";

function Hero() {
  return (
    <section className="relative text-center overflow-hidden pt-12">
      <h2 className="text-[90px] md:text-[120px] text-white font-light leading-none">
        Hello
      </h2>

      <h1 className="text-[70px] md:text-[95px] text-white leading-none">
        I am{" "}
        <span>Deepak Sharma</span>
      </h1>

      <div className="relative">

        <img
          src={heroImg}
          alt="Deepak Sharma"
          className="
          absolute
          left-1/2
          -translate-x-1/2
          bottom-[100px]
          w-[200px]
          md:w-[260px]
          z-20
          "
        />

        <p
          className="
          absolute
          left-1/2
          -translate-x-1/2
          bottom-[65px]
          text-[11px]
          text-gray-200
          z-40
          "
        >
          Available for freelance work
        </p>

        <div
          className="
          absolute
          left-1/2
          -translate-x-1/2
          bottom-[7px]
          flex
          items-center
          rounded-full
          border
          border-white/20
          z-30
          backdrop-blur-sm
          "
        >
          <button
            className="
            bg-fuchsia-500
            px-8
            py-3
            rounded-full
            text-white
            hover:bg-fuchsia-600
            duration-300
            "
          >
            portfolio
          </button>

          <button
            className="
            px-8
            py-3
            text-white
            hover:bg-fuchsia-600
            "
          >
            Hire me
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
