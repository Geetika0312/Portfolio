import { Mail, Linkedin, Phone, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import profileImage from "@assets/Profile_1787355641341.png";

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-chart-2/10 -z-10" />
      
      <div className="max-w-4xl mx-auto px-6 py-20 text-center">
        <div className="mb-8 flex justify-center">
          <Avatar className="w-32 h-32 md:w-40 md:h-40 border-4 border-primary/20" data-testid="img-profile">
            <AvatarImage 
              src={profileImage} 
              alt="Geetika Hanumara"
              className="object-cover object-[center_20%]"
            />
            <AvatarFallback className="text-3xl">GH</AvatarFallback>
          </Avatar>
        </div>
        
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6" data-testid="text-hero-name">
          Geetika Hanumara
        </h1>
        
        <p className="text-xl md:text-2xl text-muted-foreground mb-4" data-testid="text-hero-title">
          Cloud Engineer
        </p>
        
        <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-12" data-testid="text-hero-tagline">
          Building secure, reliable, and highly available Azure platforms that are easy for engineers to consume
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
          <Button 
            variant="default" 
            size="lg"
            onClick={() => scrollToSection('contact')}
            data-testid="button-contact"
          >
            <Mail className="w-4 h-4 mr-2" />
            Get in Touch
          </Button>
          
          <Button 
            variant="outline" 
            size="lg"
            onClick={() => scrollToSection('projects')}
            data-testid="button-projects"
          >
            View Projects
          </Button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <a 
            href="mailto:hanumara.geetika@gmail.com" 
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            data-testid="link-email"
          >
            <Mail className="w-4 h-4" />
            <span className="text-sm">hanumara.geetika@gmail.com</span>
          </a>
          
          <a 
            href="https://www.linkedin.com/in/geetikah" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            data-testid="link-linkedin"
          >
            <Linkedin className="w-4 h-4" />
            <span className="text-sm">LinkedIn</span>
          </a>

          <a
            href="https://github.com/Geetika0312"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            data-testid="link-github"
          >
            <Github className="w-4 h-4" />
            <span className="text-sm">GitHub</span>
          </a>
          
          <a 
            href="tel:+13828853633" 
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            data-testid="link-phone"
          >
            <Phone className="w-4 h-4" />
            <span className="text-sm">+1 382-885-3633</span>
          </a>
        </div>
      </div>
    </section>
  );
}
