import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

export const CTA = () => (
  <section id="contact" className="bg-background pb-24">
    <div className="container">
      <div className="relative overflow-hidden rounded-[2.5rem] bg-card border border-border p-10 md:p-16 text-center">
        <Sparkles className="absolute top-8 left-10 h-8 w-8 text-primary/40" />
        <Sparkles className="absolute bottom-8 right-10 h-10 w-10 text-primary/30" />
        <h2 className="font-display text-3xl md:text-5xl max-w-2xl mx-auto leading-tight">
          Ready to start your <span className="text-primary">learning journey?</span>
        </h2>
        <p className="mt-4 text-muted-foreground max-w-lg mx-auto">
          Join thousands of learners building skills, confidence, and careers with Skill Guru Foundation.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button variant="mint" size="pill-lg">Get Started Now</Button>
          <Button variant="mint-outline" size="pill-lg">Talk to a Mentor</Button>
        </div>
      </div>
    </div>
  </section>
);
