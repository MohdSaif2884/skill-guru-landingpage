import { Award, Target, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import aboutWoman from "@/assets/about-woman.png";

const features = [
  { icon: Target, title: "Mission-Driven Learning", desc: "Every course is designed around real-world outcomes and personal growth." },
  { icon: Users, title: "Community of Mentors", desc: "Learn from industry leaders and a network of supportive peers." },
  { icon: Award, title: "Certified Programs", desc: "Earn recognized certifications that open doors to new opportunities." },
];

export const About = () => {
  return (
    <section id="about" className="relative bg-surface-light text-surface-light-foreground py-24 lg:py-32">
      <div className="container grid lg:grid-cols-2 gap-16 items-center">
        {/* Image side */}
        <div className="relative">
          <div className="relative mx-auto w-full max-w-md aspect-square">
            <div className="absolute inset-0 rounded-[40%_60%_55%_45%/50%_45%_55%_50%] bg-primary/80" />
            <img
              src={aboutWoman}
              alt="Smiling student at Skill Guru Foundation"
              width={640}
              height={640}
              loading="lazy"
              className="relative z-10 w-full h-full object-contain object-bottom"
            />
            {/* Years badge */}
            <div className="absolute -right-2 bottom-10 z-20 rounded-2xl bg-background text-foreground px-5 py-3 shadow-soft border border-border">
              <div className="flex items-center gap-3">
                <div className="grid place-items-center h-10 w-10 rounded-full bg-primary text-primary-foreground">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-2xl font-display font-bold leading-none">25 Years</div>
                  <div className="text-xs text-muted-foreground mt-1">of experience</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Text side */}
        <div>
          <span className="inline-flex items-center gap-2 text-primary font-semibold">
            <span className="h-px w-8 bg-primary" /> About Us
          </span>
          <h2 className="mt-3 font-display text-4xl md:text-5xl leading-tight text-surface-light-foreground">
            The Strategy for Exponential <span className="text-primary">Growth</span> in Learning
          </h2>
          <p className="mt-5 text-base text-slate-600 leading-relaxed">
            Skill Guru Foundation is a tuition-free institution dedicated to
            educating and empowering the next generation of young leaders.
            Through innovative curriculum and personal mentorship, we equip
            students to thrive in a rapidly changing world.
          </p>

          <div className="mt-8 space-y-5">
            {features.map((f) => (
              <div key={f.title} className="flex gap-4">
                <div className="shrink-0 grid place-items-center h-11 w-11 rounded-xl bg-primary/15 text-primary">
                  <f.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold">{f.title}</h3>
                  <p className="text-sm text-slate-600 mt-1">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <Button variant="mint" size="pill-lg" className="mt-10">Learn More About Us</Button>
        </div>
      </div>
    </section>
  );
};
