import { Play, Sparkles, Rocket, BookOpen, Triangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroWoman from "@/assets/hero-woman.png";

export const Hero = () => {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-hero pt-28 pb-32 lg:pb-40">
      {/* Decorative outline icons */}
      <Rocket className="hidden md:block absolute left-8 top-32 h-16 w-16 text-primary/20 -rotate-12 float-slow" strokeWidth={1} />
      <BookOpen className="hidden md:block absolute left-12 bottom-32 h-16 w-16 text-primary/20 float-slow" strokeWidth={1} style={{ animationDelay: '1s' }} />
      <Triangle className="hidden md:block absolute right-1/3 bottom-24 h-10 w-10 text-primary/25 rotate-45" strokeWidth={1} />
      <svg className="hidden md:block absolute right-10 top-28 h-20 w-20 text-primary/20 float-slow" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.2" style={{ animationDelay: '0.5s' }}>
        <ellipse cx="32" cy="22" rx="14" ry="16" />
        <path d="M22 32 L24 44 L32 50 L40 44 L42 32" />
        <line x1="32" y1="38" x2="32" y2="56" />
      </svg>
      <Sparkles className="absolute left-1/2 top-32 h-6 w-6 text-primary/60" />

      <div className="container relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left content */}
        <div className="animate-fade-up">
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl leading-[1.05] text-foreground">
            Master New Skills,<br />
            Advance with<br />
            Confidence
          </h1>
          <p className="mt-6 text-base md:text-lg text-muted-foreground max-w-md leading-relaxed">
            Educating, Inspiring & Transforming Young Women. A
            Tuition-Free Private Middle School.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button variant="mint" size="pill-lg">Get Started Now</Button>
            <button className="group flex items-center gap-3 text-foreground font-medium">
              <span className="relative grid place-items-center h-11 w-11 rounded-full bg-primary text-primary-foreground">
                <Play className="h-4 w-4 fill-current ml-0.5" />
                <span className="absolute inset-0 rounded-full bg-primary/40 animate-ping" />
              </span>
              Watch Video
            </button>
          </div>
        </div>

        {/* Right image */}
        <div className="relative animate-fade-up" style={{ animationDelay: '0.15s' }}>
          <div className="relative mx-auto w-full max-w-md aspect-square">
            {/* Mint circle backdrop */}
            <div className="absolute inset-0 rounded-full bg-primary scale-95" />
            <div className="absolute inset-6 rounded-full bg-background/40" />

            <img
              src={heroWoman}
              alt="Young woman learning with laptop at Skill Guru Foundation"
              width={768}
              height={768}
              className="relative z-10 w-full h-full object-contain object-bottom drop-shadow-2xl"
            />

            {/* Learners badge */}
            <div className="absolute z-20 left-0 top-1/3 -translate-x-4 flex items-center gap-3 rounded-full bg-card/90 backdrop-blur border border-border pl-2 pr-4 py-2 shadow-soft">
              <div className="flex -space-x-2">
                {[
                  "https://i.pravatar.cc/40?img=47",
                  "https://i.pravatar.cc/40?img=32",
                  "https://i.pravatar.cc/40?img=44",
                ].map((src, i) => (
                  <img key={i} src={src} alt="" className="h-7 w-7 rounded-full border-2 border-card object-cover" />
                ))}
              </div>
              <span className="text-sm font-semibold text-foreground">32+ Learners</span>
            </div>

            {/* Sparkle */}
            <Sparkles className="absolute -left-4 top-8 h-8 w-8 text-primary" />
            <Triangle className="absolute -right-2 bottom-8 h-8 w-8 text-primary/60 rotate-12" strokeWidth={1.5} />
          </div>
        </div>
      </div>

      {/* Torn paper edge bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-12 bg-surface-light torn-edge-top" />
    </section>
  );
};
