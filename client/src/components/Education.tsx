import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { GraduationCap } from "lucide-react";

interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
}

const education: EducationItem[] = [
  {
    degree: "MEng Electrical and Computer Engineering",
    institution: "University of Waterloo",
    location: "Waterloo, Ontario",
    period: "August 2024 – August 2025"
  },
  {
    degree: "BE Electronics and Communication Engineering",
    institution: "St. Joseph's College of Engineering",
    location: "Chennai, Tamil Nadu",
    period: "August 2018 – April 2022"
  }
];

export default function Education() {
  return (
    <section id="education" className="py-20 px-6 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-semibold mb-4 text-center" data-testid="text-education-heading">
          Education
        </h2>
        <p className="text-muted-foreground text-center mb-12">
          Academic foundation in electrical and computer engineering
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {education.map((item, idx) => (
            <Card key={idx} data-testid={`card-education-${idx}`} className="hover-elevate">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-lg mb-2">{item.degree}</CardTitle>
                    <CardDescription className="space-y-1">
                      <div className="font-medium text-foreground">{item.institution}</div>
                      <div className="text-sm">{item.location}</div>
                      <div className="text-sm">{item.period}</div>
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
