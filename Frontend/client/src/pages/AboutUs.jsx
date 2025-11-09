import { Card } from "@/components/ui/card";
import { Target, Eye, Heart, Users, Lightbulb, Award } from "lucide-react";

export default function AboutUsPage() {
  const values = [
    {
      icon: Users,
      title: "Accessibility",
      description:
        "Making legal knowledge accessible to every citizen, regardless of their background or education.",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description:
        "Leveraging cutting-edge AI technology to simplify complex legal information.",
    },
    {
      icon: Heart,
      title: "Empowerment",
      description:
        "Empowering citizens with knowledge to understand and exercise their legal rights.",
    },
    {
      icon: Award,
      title: "Excellence",
      description:
        "Committed to providing accurate, reliable, and trustworthy legal information.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-b from-primary/5 to-background transition-all duration-300 hover:from-primary/10 hover:to-background/70">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 hover:text-primary transition-colors duration-300">
            About Us
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto transition-opacity duration-300 hover:opacity-90">
            Democratizing access to legal knowledge through artificial
            intelligence
          </p>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-24 transition-all duration-300 hover:bg-muted/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6 transition-all duration-300 hover:bg-primary/20 hover:scale-105">
                <Eye className="w-5 h-5" />
                <span className="font-semibold">Our Vision</span>
              </div>
              <h2 className="text-4xl font-bold mb-6 hover:text-primary transition-colors duration-300">
                A Legally Empowered Society
              </h2>
              <div className="prose prose-lg text-muted-foreground">
                <p className="text-lg mb-4 hover:text-foreground transition-colors duration-300">
                  We envision a society where every citizen has easy access to
                  legal knowledge and understands their constitutional rights.
                  Legal information should not be confined to law libraries or
                  accessible only through expensive consultations.
                </p>
                <p className="text-lg mb-4 hover:text-foreground transition-colors duration-300">
                  Our vision is to create a future where technology bridges the
                  gap between complex legal frameworks and ordinary citizens,
                  enabling everyone to make informed decisions about their legal
                  matters with confidence.
                </p>
                <p className="text-lg hover:text-foreground transition-colors duration-300">
                  Through AI-powered guidance and accessible information, we aim
                  to democratize legal knowledge and contribute to a more just
                  and informed society.
                </p>
              </div>
            </div>
            <Card className="p-8 bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:border-primary">
              <div className="space-y-6">
                <div className="flex items-start gap-4 transition-transform duration-300 hover:translate-x-1">
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0 transition-transform duration-300 hover:rotate-6">
                    <Target className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2 hover:text-primary transition-colors duration-300">
                      Universal Access
                    </h3>
                    <p className="text-muted-foreground">
                      Making legal knowledge available to everyone, regardless
                      of economic status or location.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 transition-transform duration-300 hover:translate-x-1">
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0 transition-transform duration-300 hover:rotate-6">
                    <Lightbulb className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2 hover:text-primary transition-colors duration-300">
                      Simplified Understanding
                    </h3>
                    <p className="text-muted-foreground">
                      Breaking down complex legal concepts into simple,
                      understandable language.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4 transition-transform duration-300 hover:translate-x-1">
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0 transition-transform duration-300 hover:rotate-6">
                    <Award className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2 hover:text-primary transition-colors duration-300">
                      Reliable Guidance
                    </h3>
                    <p className="text-muted-foreground">
                      Providing trustworthy information backed by verified legal
                      sources.
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 bg-card/50 transition-all duration-300 hover:bg-card/60">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <Card className="p-8 bg-gradient-to-br from-accent/50 to-accent/20 border-accent/30 order-2 lg:order-1 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:border-accent">
              <div className="space-y-6">
                {[
                  { icon: Users, title: "Citizen Empowerment", desc: "Enable citizens to understand their legal rights and navigate the legal system with confidence." },
                  { icon: Lightbulb, title: "AI Innovation", desc: "Harness the power of artificial intelligence to make legal information more accessible and understandable." },
                  { icon: Heart, title: "Social Impact", desc: "Create positive social change by reducing information asymmetry in legal matters." },
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-4 transition-transform duration-300 hover:translate-x-1">
                    <div className="w-12 h-12 rounded-lg bg-accent flex items-center justify-center flex-shrink-0 transition-transform duration-300 hover:rotate-6">
                      <item.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2 hover:text-accent-foreground transition-colors duration-300">
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 bg-accent/50 px-4 py-2 rounded-full mb-6 transition-all duration-300 hover:bg-accent/70 hover:scale-105">
                <Target className="w-5 h-5" />
                <span className="font-semibold">Our Mission</span>
              </div>
              <h2 className="text-4xl font-bold mb-6 hover:text-accent-foreground transition-colors duration-300">
                Bridging the Legal Knowledge Gap
              </h2>
              <div className="prose prose-lg text-muted-foreground">
                <p className="text-lg mb-4 hover:text-foreground transition-colors duration-300">
                  Our mission is to leverage artificial intelligence to provide
                  free, accessible, and accurate legal guidance to every Indian
                  citizen.
                </p>
                <p className="text-lg mb-4 hover:text-foreground transition-colors duration-300">
                  We are committed to building an intelligent platform that
                  translates complex legal language into simple, actionable
                  information.
                </p>
                <p className="text-lg hover:text-foreground transition-colors duration-300">
                  Through continuous innovation and dedication to accuracy, we
                  strive to make legal knowledge as accessible as searching the
                  internet, democratizing access to justice and legal
                  information across India.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 transition-all duration-300 hover:bg-muted/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 hover:text-primary transition-colors duration-300">
              Our Core Values
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The principles that guide our work and shape our commitment to
              users
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card
                key={index}
                className="p-6 text-center transition-all duration-300 hover:scale-105 hover:shadow-xl hover:border-primary"
                data-testid={`card-value-${index}`}
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 transition-transform duration-300 hover:rotate-6">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2 hover:text-primary transition-colors duration-300">
                  {value.title}
                </h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-24 bg-primary text-primary-foreground transition-all duration-300 hover:bg-primary/90">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-6">Making a Difference</h2>
            <p className="text-xl opacity-90 mb-8">
              Every question answered, every right understood, and every citizen
              empowered brings us closer to our vision of a legally informed
              society. Join us in this mission to democratize access to legal
              knowledge for all.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
