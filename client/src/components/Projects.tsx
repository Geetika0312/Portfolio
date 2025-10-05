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
    title: "Fixify – Home Services Platform",
    period: "January 2025 – April 2025",
    description: "MERN-based platform connecting homeowners with service professionals",
    achievements: [
      "Reduced booking failures by 30%",
      "Implemented OTP login, scheduling, and dashboards",
      "Optimized backend queries with caching, improving response time by 25%",
      "Automated CI/CD deployment with Docker and GitHub Actions on Railway"
    ],
    technologies: ["Node.js", "React", "MongoDB", "Docker", "GitHub Actions"]
  },
  {
    title: "Facial Image Denoising using Deep Learning",
    period: "January 2025 – July 2025",
    description: "Built advanced neural network models for facial image enhancement",
    achievements: [
      "Developed Autoencoder, UNET, and UNET++ models for FER-2013 dataset",
      "Trained models using MSE loss and Adam optimizer",
      "UNet++ achieved best performance (PSNR: 28.29 dB, SSIM: 0.907)",
      "Evaluated with PSNR, SSIM, and visual inspection metrics"
    ],
    technologies: ["PyTorch", "Python", "OpenCV", "NumPy"]
  },
  {
    title: "Merkle Tree-Based Authentication System",
    period: "January 2025 – April 2025",
    description: "Designed efficient data integrity verification system for IoT",
    achievements: [
      "Designed 32-node Merkle tree with O(log n) efficiency",
      "Reduced CPU load by 40%",
      "Implemented AES-CBC encryption for peer-to-peer confidentiality",
      "Tested tamper resilience with Python-based fault injection"
    ],
    technologies: ["Python", "Cryptography", "IoT"]
  },
  {
    title: "Object Detection in Low-Light Conditions",
    period: "April 2021 – April 2022",
    description: "Real-time object detection system for surveillance scenarios",
    achievements: [
      "Enhanced low-light images using MIRNet",
      "Performed real-time detection with YOLOv4",
      "Achieved 80.3% accuracy for persons and 85% for bicycles",
      "Outperformed CLAHE and classical methods in evaluation"
    ],
    technologies: ["YOLOv4", "MIRNet", "Python", "Computer Vision"]
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-semibold mb-4 text-center" data-testid="text-projects-heading">
          Featured Projects
        </h2>
        <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
          Innovative solutions spanning full-stack development, machine learning, and cybersecurity
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, idx) => (
            <Card key={idx} data-testid={`card-project-${idx}`} className="hover-elevate">
              <CardHeader>
                <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                  <span className="text-xs text-muted-foreground">{project.period}</span>
                </div>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  {project.achievements.map((achievement, achIdx) => (
                    <li key={achIdx} className="text-sm flex items-start gap-2">
                      <span className="text-primary mt-1">•</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.technologies.map((tech, techIdx) => (
                    <Badge 
                      key={techIdx} 
                      variant="outline" 
                      className="font-mono text-xs"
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
