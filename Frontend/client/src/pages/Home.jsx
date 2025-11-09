import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Scale,
  MessageSquare,
  Shield,
  Book,
  Zap,
  Users,
  ChevronRight,
  FileDown,
} from "lucide-react";
import heroImage from "@assets/generated_images/Supreme_Court_legal_hero_15809051.png";

export default function HomePage() {
  const [, setLocation] = useLocation();

  const features = [
    {
      icon: MessageSquare,
      title: "AI-Powered Chat",
      description:
        "Get instant answers to your legal questions through our intelligent AI assistant powered by advanced language models.",
    },
    {
      icon: Book,
      title: "Constitutional Knowledge",
      description:
        "Access comprehensive information about the Indian Constitution, fundamental rights, and constitutional bodies.",
    },
    {
      icon: Shield,
      title: "Secure & Private",
      description:
        "Your queries and data are protected with enterprise-grade security and encryption protocols.",
    },
    {
      icon: Zap,
      title: "Fast Responses",
      description:
        "Receive accurate legal guidance in seconds, saving you time and providing clarity on legal matters.",
    },
    {
      icon: Users,
      title: "User-Friendly",
      description:
        "Designed for everyone - no legal expertise required to understand and navigate the system.",
    },
    {
      icon: Scale,
      title: "Reliable Information",
      description:
        "Backed by verified legal sources and continuously updated to reflect current laws and regulations.",
    },
  ];

  const howItWorks = [
    {
      step: "1",
      title: "Create Account",
      description:
        "Sign up with your email and create a secure account in minutes.",
    },
    {
      step: "2",
      title: "Ask Questions",
      description:
        "Type your legal query in natural language - no legal jargon needed.",
    },
    {
      step: "3",
      title: "Get Answers",
      description:
        "Receive detailed, accurate responses powered by AI and verified legal knowledge.",
    },
  ];

  const faqs = [
    {
      question: "What is AI Legal Advisor?",
      answer:
        "AI Legal Advisor is an intelligent system that provides legal guidance and constitutional knowledge to citizens. It uses advanced AI technology to answer legal questions, explain constitutional provisions, and help you understand your rights and responsibilities under Indian law.",
    },
    {
      question: "Is the legal advice provided by AI reliable?",
      answer:
        "While our AI provides accurate information based on verified legal sources, it should be used as a starting point for understanding legal matters. For specific legal cases or critical decisions, we always recommend consulting with a qualified legal professional.",
    },
    {
      question: "How secure is my data?",
      answer:
        "We take security very seriously. All data is encrypted in transit and at rest, user authentication uses secure JWT tokens, and we follow industry best practices for data protection. Your conversations and personal information are never shared with third parties.",
    },
    {
      question: "Do I need to pay to use this service?",
      answer:
        "AI Legal Advisor is currently free to use for all registered users. Simply create an account and start asking your legal questions.",
    },
    {
      question: "Can I download the Constitution of India?",
      answer:
        "Yes! Visit our About Constitution page where you can download the official PDF of the Constitution of India and learn about various constitutional bodies.",
    },
    {
      question: "What types of legal questions can I ask?",
      answer:
        "You can ask questions about constitutional rights, fundamental duties, legal procedures, civil and criminal law basics, and general legal guidance. The AI is trained on a wide range of legal topics relevant to Indian law.",
    },
    {
      question: "How accurate are the AI responses?",
      answer:
        "Our AI is trained on verified legal sources and provides accurate information to the best of its knowledge. However, laws can be complex and subject to interpretation. Always verify critical information with a legal professional.",
    },
    {
      question: "Can I access my previous conversations?",
      answer:
        "Yes, when you're logged in, your chat history is saved and you can refer back to previous conversations at any time.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden transition-all duration-500 hover:brightness-95">
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Indian Supreme Court"
            className="w-full h-full object-cover transform transition-transform duration-700 hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/85 to-background/75" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight hover:text-primary transition-colors duration-300">
              AI-Powered Legal Guidance for Everyone
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto transition-opacity duration-300 hover:opacity-90">
              Get instant answers to your legal questions, understand your
              constitutional rights, and access reliable legal knowledge - all
              powered by advanced AI technology.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button
                size="lg"
                className="gap-2 transition-transform duration-300 hover:scale-105 hover:shadow-lg"
                onClick={() => setLocation("/login")}
              >
                Get Started
                <ChevronRight className="w-4 h-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="transition-transform duration-300 hover:scale-105 hover:shadow-lg"
                onClick={() => setLocation("/about-constitution")}
              >
                Learn About Constitution
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="transition-transform duration-300 hover:scale-105 hover:shadow-lg"
                onClick={() => setLocation("/about-constitution/download")}
              >
                <FileDown className="w-4 h-4" />
                Download Constitution
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Keep all your remaining sections unchanged (Features, How It Works, About, FAQ, CTA) */}
      {/* ... */}
    </div>
  );
}
