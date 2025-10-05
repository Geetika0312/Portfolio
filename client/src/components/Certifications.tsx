import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Award, Users } from "lucide-react";

interface Certification {
  title: string;
  issuer: string;
}

interface VolunteerRole {
  title: string;
  organization: string;
  period: string;
}

const certifications: Certification[] = [
  { title: "AZ-900", issuer: "Microsoft Azure Fundamentals" },
  { title: "SC-900", issuer: "Microsoft Security, Compliance, and Identity Fundamentals" },
  { title: "MB-920", issuer: "Microsoft Dynamics 365 Fundamentals (ERP)" },
  { title: "Tech Expressway Program", issuer: "Accenture Stream Training" },
  { title: "Deep Learning A to Z", issuer: "Udemy - Artificial Neural Networks" }
];

const volunteering: VolunteerRole[] = [
  {
    title: "Communications VP",
    organization: "Women in Engineering Grad Society, University of Waterloo",
    period: "January 2025 – August 2025"
  },
  {
    title: "Event Coordinator",
    organization: "IEEE Student Chapter, St. Joseph's College of Engineering",
    period: "September 2021 – April 2022"
  }
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 rounded-lg bg-primary/10">
                <Award className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-3xl font-semibold" data-testid="text-certifications-heading">
                Certifications
              </h2>
            </div>
            
            <div className="space-y-4">
              {certifications.map((cert, idx) => (
                <Card key={idx} data-testid={`card-certification-${idx}`} className="hover-elevate">
                  <CardHeader className="p-4">
                    <CardTitle className="text-base">{cert.title}</CardTitle>
                    <CardDescription className="text-sm">{cert.issuer}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-2 rounded-lg bg-chart-2/10">
                <Users className="w-6 h-6 text-chart-2" />
              </div>
              <h2 className="text-3xl font-semibold" data-testid="text-volunteering-heading">
                Volunteering
              </h2>
            </div>
            
            <div className="space-y-4">
              {volunteering.map((role, idx) => (
                <Card key={idx} data-testid={`card-volunteering-${idx}`} className="hover-elevate">
                  <CardHeader className="p-4">
                    <CardTitle className="text-base">{role.title}</CardTitle>
                    <CardDescription className="text-sm space-y-1">
                      <div>{role.organization}</div>
                      <div>{role.period}</div>
                    </CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
