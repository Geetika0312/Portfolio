import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Project {
  title: string;
  period: string;
  description: string;
  achievements: string[];
  technologies: string[];
}

const projects: Project[] = [
  {
    title: "Cloud Infrastructure Automation with Terraform & Kubernetes",
    period: "",
    description: "Automated, reproducible Azure infrastructure and container orchestration",
    achievements: [
      "Provisioned a multi-environment Azure infrastructure stack using Terraform, including compute, storage, and networking, with remote state management for reproducible deployments.",
      "Containerized an application with Docker and used Kubernetes to orchestrate it, configuring manifests for scaling and rolling updates."
    ],
    technologies: ["Terraform", "Azure", "Docker", "Kubernetes"]
  },
  {
    title: "Fixify – Home Services Platform",
    period: "",
    description: "MERN-based platform connecting homeowners with service professionals",
    achievements: [
      "Built a MERN-based platform connecting homeowners with service professionals, reducing booking failures by 30%.",
      "Implemented OTP login, scheduling, dashboards and deployed using GitHub Actions.",
      "Optimized backend queries with caching, improving response time by 25%."
    ],
    technologies: ["MongoDB", "Express.js", "React", "Node.js", "GitHub Actions"]
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-semibold mb-4 text-center" data-testid="text-projects-heading">
          Technical Projects
        </h2>
        <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
          Cloud automation and full-stack applications built for reliability, performance, and real-world impact
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {projects.map((project, idx) => (
            <Card key={idx} data-testid={`card-project-${idx}`} className="hover-elevate flex flex-col">
              <CardHeader>
                <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                  <CardTitle className="text-xl leading-tight">{project.title}</CardTitle>
                  <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">{project.period}</span>
                </div>
                <CardDescription className="font-medium text-foreground/80">{project.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 flex-1 flex flex-col">
                <ul className="space-y-2 flex-1">
                  {project.achievements.map((achievement, achIdx) => (
                    <li key={achIdx} className="text-xs flex items-start gap-2">
                      <span className="text-primary mt-1.5 h-1 w-1 rounded-full bg-primary flex-shrink-0" />
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1.5 pt-4">
                  {project.technologies.map((tech, techIdx) => (
                    <Badge 
                      key={techIdx} 
                      variant="outline" 
                      className="font-mono text-[9px] px-1 py-0"
                      data-testid={`badge-tech-${idx}-${techIdx}`}
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
