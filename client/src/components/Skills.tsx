import { Code, Globe, Database, Cloud, Brain, BarChart, Settings } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface SkillCategory {
  title: string;
  icon: React.ElementType;
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Languages & Tools",
    icon: Code,
    skills: ["Python", "Java", "C#", "JavaScript", "SQL", ".NET", "Git", "Docker"]
  },
  {
    title: "Web Development",
    icon: Globe,
    skills: ["React.js", "HTML", "CSS", "Node.js", "REST APIs"]
  },
  {
    title: "Database",
    icon: Database,
    skills: ["MySQL", "MongoDB", "Firebase", "SQL Server"]
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    skills: ["Microsoft Azure", "Docker", "GitHub Actions", "Railway", "CI/CD"]
  },
  {
    title: "Machine Learning",
    icon: Brain,
    skills: ["PyTorch", "TensorFlow", "NumPy", "OpenCV"]
  },
  {
    title: "Analytics",
    icon: BarChart,
    skills: ["Power BI", "Google Sheets", "Excel"]
  },
  {
    title: "Methodologies",
    icon: Settings,
    skills: ["Agile", "Scrum", "CI/CD", "Version Control", "Trello"]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-semibold mb-4 text-center" data-testid="text-skills-heading">
          Skills & Technologies
        </h2>
        <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
          A comprehensive toolkit built through academic projects and professional experience
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, idx) => {
            const Icon = category.icon;
            return (
              <Card key={idx} data-testid={`card-skill-${idx}`} className="hover-elevate">
                <CardHeader className="flex flex-row items-center gap-3 space-y-0 pb-4">
                  <div className="p-2 rounded-md bg-primary/10">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{category.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIdx) => (
                      <Badge 
                        key={skillIdx} 
                        variant="secondary" 
                        className="font-mono text-xs"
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
