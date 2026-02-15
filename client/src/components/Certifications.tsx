import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Award, Users } from "lucide-react";

interface Certification {
  title: string;
  issuer: string;
}

const certifications: Certification[] = [
  { title: "Microsoft Certified: Azure Fundamentals (AZ-900)", issuer: "Microsoft" },
  { title: "Microsoft Certified: Security, Compliance, and Identity Fundamentals (SC-900)", issuer: "Microsoft" }
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-center gap-3 mb-12">
          <div className="p-2 rounded-lg bg-primary/10">
            <Award className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-4xl font-semibold text-center" data-testid="text-certifications-heading">
            Certifications
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certifications.map((cert, idx) => (
            <Card key={idx} data-testid={`card-certification-${idx}`} className="hover-elevate">
              <CardHeader className="p-6">
                <CardTitle className="text-lg leading-snug">{cert.title}</CardTitle>
                <CardDescription className="text-primary font-medium">{cert.issuer}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
