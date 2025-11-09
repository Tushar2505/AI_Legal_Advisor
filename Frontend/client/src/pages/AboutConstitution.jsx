import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Download,
  Building2,
  Users,
  Landmark,
  BookOpen,
  Scale,
  Shield,
} from "lucide-react";
import { useLocation } from "wouter"; // ✅ added for navigation
import constitutionImage from "@assets/generated_images/Constitution_book_professional_87138848.png";

export default function AboutConstitutionPage() {
  const [, setLocation] = useLocation(); // ✅ for client-side routing

  const constitutionalBodies = [
    {
      icon: Building2,
      name: "Supreme Court of India",
      description:
        "The highest judicial authority and final court of appeal under the Constitution of India. It consists of the Chief Justice and 33 other judges.",
    },
    {
      icon: Landmark,
      name: "Parliament of India",
      description:
        "The supreme legislative body consisting of the President and two Houses - Rajya Sabha (Council of States) and Lok Sabha (House of the People).",
    },
    {
      icon: Scale,
      name: "Election Commission",
      description:
        "An autonomous constitutional authority responsible for administering Union and State election processes in India.",
    },
    {
      icon: Users,
      name: "Union Public Service Commission",
      description:
        "Central recruiting agency responsible for recruitment to All India Services and Central Civil Services through competitive examinations.",
    },
    {
      icon: Shield,
      name: "Comptroller and Auditor General",
      description:
        "Constitutional authority responsible for auditing all receipts and expenditure of the Government of India and state governments.",
    },
    {
      icon: BookOpen,
      name: "Finance Commission",
      description:
        "Constitutional body that makes recommendations on distribution of tax revenues between the Union and States.",
    },
  ];

  // ✅ Updated logic — navigate internally instead of opening an external link
  const handleDownload = () => {
    setLocation("/about-constitution/download");
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={constitutionImage}
            alt="Constitution of India"
            className="w-full h-full object-cover transform transition-transform duration-700 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/90 to-background/80" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-16 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 hover:text-primary transition-colors duration-300">
            Constitution of India
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8 transition-opacity duration-300 hover:opacity-90">
            The supreme law of India, laying down the framework that defines fundamental political principles, powers, and duties of the government.
          </p>
          <Button
            size="lg"
            onClick={handleDownload}
            className="gap-2 transition-transform duration-200 hover:scale-105 hover:shadow-lg"
            data-testid="button-download-constitution"
          >
            <Download className="w-5 h-5" />
            Download Constitution PDF
          </Button>
        </div>
      </section>

      {/* About Constitution */}
      <section className="py-24 transition-all duration-300 hover:bg-muted/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-8 text-center hover:text-primary transition-colors duration-300">
              About the Constitution
            </h2>
            <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
              <p className="text-lg transition-all duration-200 hover:text-foreground">
                The Constitution of India is the supreme law of India. It was adopted by the Constituent Assembly on 26 November 1949 and came into effect on 26 January 1950. The date of 26 January was chosen to commemorate the Purna Swaraj declaration of independence of 1930.
              </p>
              <p className="text-lg transition-all duration-200 hover:text-foreground">
                With its 470 articles divided into 25 parts, 12 schedules, 5 appendices, and 105 amendments (as of 2024), the Constitution of India is the longest written constitution of any sovereign country in the world. It imparts constitutional supremacy and not parliamentary supremacy, as it is not created by the Parliament but by a constituent assembly, and adopted by its people with a declaration in its preamble.
              </p>
              <p className="text-lg transition-all duration-200 hover:text-foreground">
                The Constitution provides for a parliamentary system of government which is federal in structure with certain unitary features. The constitutional head of the Executive of the Union is the President. The primary duty of the President is to preserve, protect and defend the constitution and the law of India as made part of his oath (Article 60 of Indian constitution).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-24 bg-card/50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-4 text-center hover:text-primary transition-colors duration-300">
            Key Features
          </h2>
          <p className="text-xl text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
            The Constitution embodies several distinctive features that make it unique
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Fundamental Rights",
                description:
                  "Guarantees civil liberties such as equality before law, freedom of speech and expression, and freedom of religion.",
              },
              {
                title: "Directive Principles",
                description:
                  "Guidelines for the framing of laws by the government to establish a just society in the country.",
              },
              {
                title: "Fundamental Duties",
                description:
                  "Moral obligations of all citizens to help promote a spirit of patriotism and unity.",
              },
              {
                title: "Federal Structure",
                description:
                  "Division of powers between the central government and state governments.",
              },
              {
                title: "Parliamentary System",
                description:
                  "Based on the British parliamentary system with an elected head of state.",
              },
              {
                title: "Independent Judiciary",
                description:
                  "Ensures the supremacy of law and protects the rights of citizens.",
              },
            ].map((feature, index) => (
              <Card
                key={index}
                className="p-6 transition-transform duration-300 hover:scale-105 hover:shadow-xl hover:border-primary"
                data-testid={`card-feature-${index}`}
              >
                <h3 className="font-semibold text-lg mb-2 hover:text-primary transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Constitutional Bodies */}
      <section className="py-24 transition-all duration-300 hover:bg-muted/10">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-4 text-center hover:text-primary transition-colors duration-300">
            Constitutional Bodies
          </h2>
          <p className="text-xl text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
            Independent institutions established by the Constitution to ensure democratic governance
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {constitutionalBodies.map((body, index) => (
              <Card
                key={index}
                className="p-8 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:border-primary"
                data-testid={`card-body-${index}`}
              >
                <div className="flex gap-4">
                  <div className="rounded-lg bg-primary/10 w-12 h-12 flex items-center justify-center flex-shrink-0 transition-transform duration-300 hover:rotate-6">
                    <body.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2 hover:text-primary transition-colors duration-300">
                      {body.name}
                    </h3>
                    <p className="text-muted-foreground">{body.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Download CTA */}
      <section className="py-24 bg-primary text-primary-foreground transition-all duration-300 hover:bg-primary/90">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-4">Read the Full Constitution</h2>
          <p className="text-xl mb-8 opacity-90">
            Download the official PDF of the Constitution of India to explore all articles, schedules, and amendments
          </p>
          <Button
            size="lg"
            variant="secondary"
            onClick={handleDownload}
            className="gap-2 transition-transform duration-200 hover:scale-110 hover:shadow-lg"
            data-testid="button-download-cta"
          >
            <Download className="w-5 h-5" />
            Download Constitution PDF
          </Button>
          <p className="text-sm mt-4 opacity-75">
            Official document from the Government of India
          </p>
        </div>
      </section>
    </div>
  );
}
