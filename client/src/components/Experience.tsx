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
                  <CardDescription className="text-base font-semibold text-foreground">Zomp Inc.</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="md:pl-24">
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                  <span>Migrated applications from bare-metal VMs to Azure App Services and Azure Container Apps, containerizing workloads with Docker and improving deployment efficiency by 75%.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                  <span>Managed an AKS cluster and its workloads, configuring horizontal and vertical scaling to reduce infrastructure cost by 45%.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                  <span>Replaced ClickOps provisioning in the Azure portal with Terraform, defining infrastructure as version-controlled, reusable modules with remote state management for reproducible deployments.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                  <span>Built and maintained CI/CD pipelines with GitHub Actions across multiple repositories, automating build and deployment workflows and cutting manual release efforts by nearly 50%.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                  <span>Automated routine infrastructure and administration tasks with PowerShell and Bash scripts.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                  <span>Configured custom domains and DNS routing for cloud-hosted services, enabling secure and reliable access to internal platforms.</span>
                </li>
                {[
                  "Enforced authentication and RBAC across internal applications, strengthening identity and permission management.",
                  "Provisioned Azure Storage Accounts and File Shares to centralize secure document access, improving collaboration.",
                  "Administered a PostgreSQL database with persistent storage for containerized workloads, ensuring durable data retention.",
                  "Owned an internal issue-tracking platform end-to-end; cutting issue resolution time by approximately 40%.",
                  "Acted as primary technical contact for client-reported cloud issues, cutting response turnaround by 80%.",
                  "Troubleshot Microsoft licensing and account provisioning issues to restore user access and minimize downtime."
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-primary mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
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
                  <span>Integrated Azure services and automated deployments with GitHub Actions, boosting deployment speed by 30%.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                  <span>Built custom plugins, Power Automate flows, and REST APIs to automate business processes, reducing manual effort by 25%.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                  <span>Developed and customized ERP modules in Microsoft Dynamics 365 Finance & Operations using C#, .NET, and SQL, improving financial workflow efficiency by about 40%.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                  <span>Extended data entities and optimized SQL Server queries, reducing execution time by 20%.</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
