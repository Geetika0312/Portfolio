import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Building2 } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-semibold mb-4 text-center" data-testid="text-experience-heading">
          Work Experience
        </h2>
        <p className="text-muted-foreground text-center mb-12">
          Professional journey in enterprise software development
        </p>

        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border hidden md:block" />
          
          <Card className="relative" data-testid="card-experience-accenture">
            <CardHeader>
              <div className="flex items-start gap-4">
                <div className="hidden md:flex w-16 h-16 rounded-lg bg-primary/10 items-center justify-center flex-shrink-0">
                  <Building2 className="w-8 h-8 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <CardTitle className="text-2xl">Application Developer</CardTitle>
                    <span className="text-sm text-muted-foreground">December 2022 – July 2024</span>
                  </div>
                  <CardDescription className="text-base">Accenture</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="md:pl-24">
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Developed ERP modules with C#, .NET, and SQL, improving financial workflows by 40%</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Automated processes with Entity Framework and REST APIs, reducing manual tasks by 25%</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Designed CI/CD pipelines in Azure and Docker, improving deployment speed and stability by 30%</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Integrated data sources and resolved compatibility issues, reducing defect rates by 20%</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Delivered modular backend components from technical designs, cutting development time by 20%</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Collaborated in Agile sprints with cross-functional teams to deliver scalable, secure solutions</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Ensured compliance and security with role-based access controls and documentation</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
