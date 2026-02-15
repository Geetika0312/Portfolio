import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Building2 } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-semibold mb-4 text-center" data-testid="text-experience-heading">
          Professional Experience
        </h2>
        <p className="text-muted-foreground text-center mb-12">
          Experience in cloud infrastructure architecting and enterprise application development
        </p>

        <div className="space-y-8 relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border hidden md:block" />
          
          <Card className="relative" data-testid="card-experience-zomp">
            <CardHeader>
              <div className="flex items-start gap-4">
                <div className="hidden md:flex w-16 h-16 rounded-lg bg-primary/10 items-center justify-center flex-shrink-0">
                  <Building2 className="w-8 h-8 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <CardTitle className="text-2xl">Cloud & Infrastructure Engineer</CardTitle>
                    <span className="text-sm text-muted-foreground font-medium">November 2025 – Present</span>
                  </div>
                  <CardDescription className="text-base font-semibold text-foreground">Zomp Inc. | Toronto, Ontario</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="md:pl-24">
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                  <span>Architected and deployed cloud-native applications on Azure App Services and Azure Container Apps using Docker and Bicep, reducing configuration drift by 40%.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                  <span>Designed CI/CD pipelines using GitHub Actions and Azure Pipelines for 10+ repositories, reducing release effort by 50% with a 99.5% success rate.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                  <span>Provisioned PostgreSQL databases with automated backup and DR procedures, ensuring 99.9% uptime.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                  <span>Implemented Azure networking (VNets, NSGs, App Gateway) with SSL/TLS and Azure AD RBAC policies for secure multi-tier deployments.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                  <span>Established observability with Azure Monitor and Application Insights, reducing MTTD by 60% via custom dashboards and alerts.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                  <span>Built internal developer tools improving productivity and reducing infrastructure request turnaround by 70%.</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="relative" data-testid="card-experience-accenture">
            <CardHeader>
              <div className="flex items-start gap-4">
                <div className="hidden md:flex w-16 h-16 rounded-lg bg-primary/10 items-center justify-center flex-shrink-0">
                  <Building2 className="w-8 h-8 text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                    <CardTitle className="text-2xl">Application Developer</CardTitle>
                    <span className="text-sm text-muted-foreground font-medium">December 2022 – July 2024</span>
                  </div>
                  <CardDescription className="text-base font-semibold text-foreground">Accenture | Chennai, India</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="md:pl-24">
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                  <span>Developed customized ERP modules in Dynamics 365 using C#, .NET, and SQL Server, improving operational efficiency by 40%.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                  <span>Integrated Azure services and implemented CI/CD pipelines using Docker and GitHub Actions, improving deployment velocity by 30%.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                  <span>Built custom APIs and Power Automate flows, reducing manual operational overhead by 25%.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                  <span>Optimized database queries and indexing strategies, reducing execution time by 20%.</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
