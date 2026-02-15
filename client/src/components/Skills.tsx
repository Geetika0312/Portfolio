import { Cloud, Server, Shield, Terminal, Database, Code, Layout, Settings } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface SkillCategory {
  title: string;
  icon: React.ElementType;
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Cloud & Platform",
    icon: Cloud,
    skills: ["Azure App Services", "AKS", "Container Apps", "Storage", "Azure Functions", "Key Vault", "Azure DevOps", "Multi-cloud", "Platform-as-a-Product"]
  },
  {
    title: "Infrastructure as Code",
    icon: Server,
    skills: ["Terraform", "Azure Bicep", "ARM Templates", "Ansible", "Infrastructure automation", "Policy-as-Code"]
  },
  {
    title: "Container & Orchestration",
    icon: Layout,
    skills: ["Kubernetes", "AKS", "Docker", "Helm", "Docker Compose", "Microservices"]
  },
  {
    title: "DevOps & CI/CD",
    icon: Settings,
    skills: ["GitHub Actions", "Azure Pipelines", "GitOps", "ArgoCD", "Jenkins", "GitLab CI/CD"]
  },
  {
    title: "Monitoring & Observability",
    icon: Terminal,
    skills: ["Prometheus", "Grafana", "Azure Monitor", "Application Insights", "ELK Stack", "Log Analytics", "Tracing"]
  },
  {
    title: "Networking & Security",
    icon: Shield,
    skills: ["Azure VNet", "NSGs", "App Gateway", "Load Balancers", "SSL/TLS", "Azure AD (Entra ID)", "RBAC", "Zero Trust"]
  },
  {
    title: "Scripting & Development",
    icon: Code,
    skills: ["PowerShell", "Azure CLI", "Bash", "Python", "C#", "JavaScript", ".NET", "Node.js", "React.js", "REST APIs"]
  },
  {
    title: "Databases & Data",
    icon: Database,
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Azure SQL Database", "Migration", "Performance tuning"]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-semibold mb-4 text-center" data-testid="text-skills-heading">
          Technical Skills
        </h2>
        <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
          Specialized expertise in cloud infrastructure, DevOps automation, and modern software development
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, idx) => {
            const Icon = category.icon;
            return (
              <Card key={idx} data-testid={`card-skill-${idx}`} className="hover-elevate">
                <CardHeader className="flex flex-row items-center gap-3 space-y-0 pb-4">
                  <div className="p-2 rounded-md bg-primary/10">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <CardTitle className="text-sm font-bold leading-tight">{category.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIdx) => (
                      <Badge 
                        key={skillIdx} 
                        variant="secondary" 
                        className="font-mono text-[10px] px-1.5 py-0"
                        data-testid={`badge-skill-${idx}-${skillIdx}`}
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
