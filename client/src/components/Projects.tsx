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
    title: "Azure Kubernetes Platform – Internal Developer Platform",
    period: "January 2025 – April 2025",
    description: "Production-grade AKS cluster for enterprise microservices",
    achievements: [
      "Deployed AKS with multi-namespace isolation supporting 15+ microservices with 99.9% uptime",
      "Implemented GitOps workflow using ArgoCD, enabling automated rollbacks and reducing deployment time by 65%",
      "Configured Prometheus and Grafana with 50+ custom dashboards for proactive incident response",
      "Created Helm charts reducing service onboarding from 2 days to 2 hours"
    ],
    technologies: ["AKS", "ArgoCD", "Kubernetes", "Prometheus", "Grafana", "Helm", "GitOps"]
  },
  {
    title: "Fixify – MERN Stack Home Services Platform",
    period: "January 2025 – April 2025",
    description: "Full-stack service platform with real-time features",
    achievements: [
      "Built with MongoDB, Express.js, React, and Node.js featuring OTP auth and RBAC",
      "Containerized with Docker and deployed via Railway with GitHub Actions CI/CD",
      "Implemented Redis caching and indexing, improving API response time by 25%",
      "Reduced booking failures by 30% through real-time scheduling logic"
    ],
    technologies: ["MongoDB", "Express.js", "React", "Node.js", "Docker", "Redis", "GitHub Actions"]
  },
  {
    title: "Infrastructure Automation with Terraform",
    period: "September 2024 – December 2024",
    description: "Automated cloud provisioning for multi-environment scaling",
    achievements: [
      "Managed 50+ Azure resources across dev/staging/prod with remote state and workspace isolation",
      "Developed reusable modules for networking, compute, and storage",
      "Reduced infrastructure deployment time by 80%",
      "Ensured 100% configuration consistency across environments"
    ],
    technologies: ["Terraform", "Azure", "IaC", "Automation"]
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
          Production-grade implementations focusing on scalability, automation, and reliability
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
