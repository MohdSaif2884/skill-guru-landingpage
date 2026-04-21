import { Clock, Users, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const courses = [
  { tag: "Technology", title: "Modern Web Development with React", duration: "12 weeks", students: "1.2k", rating: 4.9, gradient: "from-primary/30 to-primary/5" },
  { tag: "Design", title: "UI/UX Design Fundamentals & Practice", duration: "8 weeks", students: "890", rating: 4.8, gradient: "from-primary/40 to-primary/10" },
  { tag: "Business", title: "Entrepreneurship & Leadership Skills", duration: "10 weeks", students: "640", rating: 4.9, gradient: "from-primary/35 to-primary/5" },
];

export const Courses = () => {
  return (
    <section id="courses" className="relative bg-background py-24 lg:py-32">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 text-primary font-semibold">
            <span className="h-px w-8 bg-primary" /> Popular Courses <span className="h-px w-8 bg-primary" />
          </span>
          <h2 className="mt-3 font-display text-4xl md:text-5xl leading-tight">
            Explore Our Featured <span className="text-primary">Courses</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Hand-picked programs taught by experts to help you grow at every stage.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((c) => (
            <article key={c.title} className="group rounded-3xl bg-card border border-border overflow-hidden hover:-translate-y-1 transition-smooth hover:shadow-mint">
              <div className={`h-44 bg-gradient-to-br ${c.gradient} relative`}>
                <span className="absolute top-4 left-4 text-xs font-semibold px-3 py-1 rounded-full bg-background/80 backdrop-blur text-foreground">
                  {c.tag}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-bold leading-snug">{c.title}</h3>
                <div className="mt-5 flex items-center justify-between text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" /> {c.duration}</span>
                  <span className="flex items-center gap-1.5"><Users className="h-4 w-4" /> {c.students}</span>
                  <span className="flex items-center gap-1.5 text-primary"><Star className="h-4 w-4 fill-current" /> {c.rating}</span>
                </div>
                <Button variant="mint-outline" size="pill" className="mt-6 w-full">Enroll Now</Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
