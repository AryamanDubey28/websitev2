import Silk from "../Silk";
import SplitText from "../SplitText";
import { InteractiveButton } from "../ui/Buttons";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden"
      style={{ marginTop: "-100px", paddingTop: "100px" }}
    >
      <div
        className="absolute inset-0"
        style={{
          zIndex: 0,
          background: '#000000'
        }}
      >
        {/* Add the signature ReactBits glow effect */}
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle at 50% 50%, rgba(6, 182, 212, 0.08) 0%, rgba(14, 165, 233, 0.04) 40%, rgba(59, 130, 246, 0.02) 70%, transparent 100%)',
            filter: 'blur(60px)',
            transform: 'scale(1.2)'
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(circle at 50% 50%, rgba(139, 92, 246, 0.03) 0%, rgba(124, 58, 237, 0.01) 50%, transparent 80%)',
            filter: 'blur(80px)',
            transform: 'scale(1.3)'
          }}
        />
      </div>
      <div className="absolute inset-0 z-10">
        <Silk
          speed={5}
          scale={1}
          color="#6b46c1"
          noiseIntensity={1.5}
          rotation={4.49}
        />
      </div>
      <div
        className="pointer-events-none absolute inset-0 z-20"
        style={{
          background:
            "linear-gradient(160deg, rgba(12, 8, 46, 0.88) 8%, rgba(26, 11, 64, 0.78) 45%, rgba(8, 7, 33, 0.78) 100%)",
        }}
      />

      <div
        className="relative z-30 mx-auto flex w-full flex-col items-center px-6 pb-28 pt-32 sm:px-10 lg:pt-44"
        style={{ maxWidth: "min(88rem, calc(100vw - 3rem))" }}
      >
        <div className="relative z-30 mx-auto max-w-4xl text-center">
          <div className="pointer-events-none absolute -inset-x-10 -inset-y-16 -z-10 rounded-[3rem] border border-white/10 bg-[#090425]/70 shadow-[0_50px_140px_rgba(6,4,25,0.7)] backdrop-blur-3xl" />
          <div className="pointer-events-none absolute -top-20 left-1/2 h-52 w-[min(28rem,85vw)] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(144,97,255,0.35),transparent_65%)] blur-3xl" />
          <div className="relative inline-flex items-center gap-3 rounded-full border border-white/[0.18] bg-white/10 px-4 py-2 text-xs font-medium uppercase tracking-wide text-white/70 shadow-[0_12px_42px_rgba(9,6,30,0.45)]">
            <span className="rounded-full bg-gradient-to-r from-teal-400 via-purple-500 to-indigo-500 px-3 py-1 text-[0.7rem] font-semibold text-white">
              New
            </span>
            Private-first agents launching faster than ever.
          </div>

          <div className="mt-10 space-y-6">
            <SplitText
              text="AI Agents."
              tag="h1"
              className="block text-5xl font-semibold leading-tight tracking-tight text-white drop-shadow-[0_18px_36px_rgba(5,3,23,0.6)] md:text-7xl"
              delay={60}
              duration={0.75}
              ease="power3.out"
              splitType="chars"
              from={{ opacity: 0, y: 70 }}
              to={{ opacity: 1, y: 0 }}
              threshold={0.2}
              rootMargin="-60px"
              textAlign="center"
            />
            <SplitText
              text="Private."
              tag="h1"
              className="block text-5xl font-semibold leading-tight tracking-tight text-white drop-shadow-[0_18px_36px_rgba(5,3,23,0.6)] md:text-7xl"
              delay={45}
              duration={0.75}
              ease="power3.out"
              splitType="chars"
              from={{ opacity: 0, y: 70 }}
              to={{ opacity: 1, y: 0 }}
              threshold={0.2}
              rootMargin="-60px"
              textAlign="center"
            />
            <SplitText
              text="Built For You."
              tag="h1"
              className="block text-5xl font-semibold leading-tight tracking-tight text-white drop-shadow-[0_18px_40px_rgba(6,4,25,0.68)] md:text-7xl"
              delay={35}
              duration={0.9}
              ease="power3.out"
              splitType="chars"
              from={{ opacity: 0, y: 70, scale: 0.9 }}
              to={{ opacity: 1, y: 0, scale: 1 }}
              threshold={0.2}
              rootMargin="-60px"
              textAlign="center"
              gradientText
            />
          </div>

          <SplitText
            text="Ditch generic assistants. Async engineers private AI agents that plug directly into your stack, automate the grind, and keep humans in full control."
            tag="p"
            className="mx-auto mt-8 max-w-2xl text-lg text-white/80 drop-shadow-[0_12px_34px_rgba(5,4,20,0.55)]"
            delay={20}
            duration={0.65}
            ease="power2.out"
            splitType="words"
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.2}
            rootMargin="-80px"
            textAlign="center"
          />

          <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <InteractiveButton href="#contact">Contact Us Now</InteractiveButton>
            <InteractiveButton href="#solutions" variant="ghost">
              Explore Capabilities
            </InteractiveButton>
          </div>
        </div>

        <div className="relative z-30 mt-14 flex flex-wrap justify-center gap-4 text-sm text-white/75">
          <div className="flex items-center gap-2 rounded-full border border-white/[0.18] bg-white/10 px-4 py-2 backdrop-blur-lg transition-colors duration-300 hover:border-white/[0.28]">
            <span className="inline-block h-2 w-2 rounded-full bg-gradient-to-r from-teal-400 to-purple-400" />
            Functional
          </div>
          <div className="flex items-center gap-2 rounded-full border border-white/[0.18] bg-white/10 px-4 py-2 backdrop-blur-lg transition-colors duration-300 hover:border-white/[0.28]">
            <span className="inline-block h-2 w-2 rounded-full bg-gradient-to-r from-purple-400 to-indigo-400" />
            High-Performance
          </div>
          <div className="flex items-center gap-2 rounded-full border border-white/[0.18] bg-white/10 px-4 py-2 backdrop-blur-lg transition-colors duration-300 hover:border-white/[0.28]">
            <span className="inline-block h-2 w-2 rounded-full bg-gradient-to-r from-teal-400 to-cyan-400" />
            Enterprise Security
          </div>
        </div>
      </div>
    </section>
  );
}
