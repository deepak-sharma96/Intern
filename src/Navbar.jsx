import portraitImg from "./assets/niga.png";

function Navbar() {
  return (
    <section
      id="home"
      className="relative w-full min-h-[960px] overflow-hidden text-[#f7efff] bg-[#2b0045] tracking-[0px]"
    >
      <header className="relative z-10 grid grid-cols-[auto_1fr_auto] items-center gap-[34px] h-[78px] px-[92px] border-b border-white/20 max-[980px]:grid-cols-[1fr_auto] max-[980px]:px-[28px] max-[640px]:gap-[16px]">
        <a
          href="#home"
          className="text-[19px] italic underline text-inherit max-[640px]:text-[17px]"
        >
          Portfolio Name
        </a>

        <nav className="flex justify-center gap-[54px] max-[980px]:hidden" aria-label="Primary navigation">
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-[11px]  uppercase text-inherit inline-flex items-center gap-1">
            LinkedIn <span aria-hidden="true">↗</span>
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-[11px] uppercase text-inherit inline-flex items-center gap-1">
            Twitter <span aria-hidden="true">↗</span>
          </a>
          <a href="https://dribbble.com" target="_blank" rel="noreferrer" className="text-[11px] uppercase text-inherit inline-flex items-center gap-1">
            Dribbble <span aria-hidden="true">↗</span>
          </a>
          <a href="#about" className="text-[11px]  uppercase text-inherit inline-flex items-center gap-1">
            About Me <span aria-hidden="true">↗</span>
          </a>
          <a href="#contact" className="text-[11px]  uppercase text-inherit inline-flex items-center gap-1">
            Contact <span aria-hidden="true">↗</span>
          </a>
        </nav>

        <a
          href="#contact"
          className="inline-flex items-center justify-center min-w-[112px] h-[30px] rounded-full bg-gradient-to-r from-[#ef3bff] to-[#af48ff] text-[11px] font-bold uppercase text-inherit max-[640px]:min-w-[98px] max-[640px]:text-[10px]"
        >
          Let's Talk
        </a>
      </header>

      <div className="relative z-20 pt-[108px] text-center max-[640px]:pt-[86px]">
        <p className="m-0 text-[clamp(58px,7vw,104px)] leading-[0.98] max-[640px]:text-[clamp(46px,14vw,68px)]">
          Hello
        </p>
        <h1 className="m-0 text-[clamp(58px,7vw,104px)] leading-[0.98]  max-[640px]:text-[clamp(46px,14vw,68px)]">
          I am <span className="text-[#b94cff] italic" style={{ fontFamily: '"Georgia",serif' }}>
            Deepak Sharma
          </span>
        </h1>
      </div>

      <div
        aria-hidden="true"
        className="absolute left-1/2 bottom-[-6px] w-[min(820px,74vw)] h-[560px] -translate-x-1/2 max-[640px]:w-[92vw] max-[640px]:h-[470px]"
      >
        <div className="absolute inset-x-0 bottom-0 h-[390px] rounded-[420px_420px_0_0] bg-[#631184] max-[640px]:h-[320px]" />
        <img
          src={portraitImg}
          alt=""
          className="absolute left-1/2 bottom-0 z-20 w-[400px] max-w-full -translate-x-1/2 max-[640px]:w-[330px]"
        />
      </div>

      <div className="absolute z-30 left-1/2 bottom-[28px] grid justify-items-center gap-2 -translate-x-1/2">
        <span className="px-3 py-1 rounded-full bg-black/35 text-[11px]">
          Available for freelance work
        </span>
        <div className="flex p-2 border border-white/72 rounded-full bg-white/14 backdrop-blur-sm">
          <a
            href="#projects"
            className="inline-flex items-center justify-center min-h-[44px] px-7 rounded-full bg-gradient-to-r from-[#f348ff] to-[#c447ff] text-white text-[inherit]"
          >
            Portfolio ↗
          </a>
          <a
            href="mailto:deepak.sharma.techni@gmail.com"
            className="inline-flex items-center justify-center min-h-[44px] px-7 rounded-full text-white/80"
          >
            Hire me
          </a>
        </div>
      </div>
    </section>
  );
}

export default Navbar;
