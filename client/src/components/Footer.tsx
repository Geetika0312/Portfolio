import { Mail, Linkedin, Github } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 px-6 border-t">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-semibold mb-4">Geetika Hanumara</h3>
            <p className="text-sm text-muted-foreground">
              Cloud Engineer specializing in secure, reliable Azure platforms and infrastructure automation
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <div className="space-y-2">
              {["Skills", "Projects", "Experience", "Education", "Contact"].map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    const element = document.getElementById(item.toLowerCase());
                    element?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
                  data-testid={`button-footer-${item.toLowerCase()}`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Connect</h3>
            <div className="flex gap-4">
              <a
                href="mailto:hanumara.geetika@gmail.com"
                className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center hover-elevate active-elevate-2"
                data-testid="link-footer-email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/geetikah"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center hover-elevate active-elevate-2"
                data-testid="link-footer-linkedin"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://github.com/Geetika0312"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center hover-elevate active-elevate-2"
                data-testid="link-footer-github"
              >
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t text-center text-sm text-muted-foreground">
          <p>© {currentYear} Geetika Hanumara. Built with React, TypeScript & Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
