import { Mail, Linkedin, Github, Phone, MapPin } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-6 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-semibold mb-4 text-center" data-testid="text-contact-heading">
          Get in Touch
        </h2>
        <p className="text-muted-foreground text-center mb-12">
          I'm always open to discussing new opportunities and collaborations
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-6 hover-elevate" data-testid="card-contact-email">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Email</h3>
                <a 
                  href="mailto:hanumara.geetika@gmail.com"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  hanumara.geetika@gmail.com
                </a>
              </div>
            </div>
          </Card>

          <Card className="p-6 hover-elevate" data-testid="card-contact-linkedin">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Linkedin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">LinkedIn</h3>
                <a 
                  href="https://www.linkedin.com/in/geetikah"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  linkedin.com/in/geetikah
                </a>
              </div>
            </div>
          </Card>

          <Card className="p-6 hover-elevate" data-testid="card-contact-phone">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Phone</h3>
                <a 
                  href="tel:+13828853633"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  +1 382-885-3633
                </a>
              </div>
            </div>
          </Card>

          <Card className="p-6 hover-elevate" data-testid="card-contact-github">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Github className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">GitHub</h3>
                <a
                  href="https://github.com/Geetika0312"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  github.com/Geetika0312
                </a>
              </div>
            </div>
          </Card>

          <Card className="p-6 hover-elevate" data-testid="card-contact-location">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">Location</h3>
                <p className="text-sm text-muted-foreground">
                  Toronto, Ontario, Canada
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
