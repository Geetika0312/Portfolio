import { Cloud, Server, Shield, Terminal, Database, Code, Users, Workflow } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface SkillCategory {
  title: string;
  icon: React.ElementType;
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Cloud Platforms",
    icon: Cloud,
    skills: ["Microsoft Azure", "App Services", "Container Apps", "Storage Accounts", "DNS", "Networking", "AKS"]
  },
  {
    title: "Infrastructure",
    icon: Server,
    skills: ["Terraform", "Kubernetes", "Docker"]
  },
  {
    title: "Scripting & Automation",
    icon: Workflow,
    skills: ["PowerShell", "Bash", "Python", "GitHub Actions", "Git"]
  },
  {
    title: "Identity & Access",
    icon: Shield,
    skills: ["Azure AD (Entra ID)", "SCIM", "RBAC", "IAM"]
  },
  {
    title: "Cloud Administration",
    icon: Users,
    skills: ["Microsoft 365", "Exchange Online", "Intune", "User & Device Management"]
  },
  {
    title: "Languages & Frameworks",
    icon: Code,
    skills: ["C#", ".NET", "JavaScript", "React.js", "Node.js", "REST APIs"]
  },
  {
    title: "Databases",
    icon: Database,
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Firebase"]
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
