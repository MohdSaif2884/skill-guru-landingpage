import { GraduationCap, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

export const Footer = () => (
  <footer className="bg-card border-t border-border py-14">
    <div className="container grid md:grid-cols-4 gap-10">
      <div className="md:col-span-1">
        <a href="#home" className="flex items-center gap-2">
          <span className="grid place-items-center h-9 w-9 rounded-xl bg-primary text-primary-foreground">
            <GraduationCap className="h-5 w-5" />
          </span>
          <span className="font-display text-xl font-bold">SkillGuru</span>
        </a>
        <p className="mt-4 text-sm text-muted-foreground">
          Educating, inspiring and transforming young learners — tuition-free.
        </p>
        <div className="mt-5 flex gap-3">
          {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
            <a key={i} href="#" className="grid place-items-center h-9 w-9 rounded-full bg-secondary text-foreground hover:bg-primary hover:text-primary-foreground transition-smooth">
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>

      {[
        { title: "Explore", links: ["Home", "About", "Courses", "Blog"] },
        { title: "Support", links: ["Help Center", "Contact", "FAQ", "Privacy"] },
        { title: "Contact", links: ["hello@skillguru.org", "+1 (555) 123-4567", "123 Learning Ave"] },
      ].map((col) => (
        <div key={col.title}>
          <h4 className="font-display font-bold mb-4">{col.title}</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {col.links.map((l) => (
              <li key={l}><a href="#" className="hover:text-primary transition-colors">{l}</a></li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    <div className="container mt-10 pt-6 border-t border-border text-center text-sm text-muted-foreground">
      © {new Date().getFullYear()} Skill Guru Foundation. All rights reserved.
    </div>
  </footer>
);
