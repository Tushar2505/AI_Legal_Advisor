import { Card } from "@/components/ui/card";
import { GraduationCap, User, Award } from "lucide-react";
import mentorImage from "@assets/generated_images/Professor_mentor.png";
import student1Image from "@assets/generated_images/Tushar_Gakhare.png";
import student2Image from "@assets/generated_images/Saurabh_Sable.png";
import student3Image from "@assets/generated_images/Saurabh_Shekade.png";
import student4Image from "@assets/generated_images/Chandrashekhar_Thakare.png";

export default function AboutProjectPage() {
  const students = [
    {
      name: "Tushar Gakhare",
      rollNo: "BE22F06F016",
      image: student1Image
    },
    {
      name: "Saurabh Sable",
      rollNo: "BE22F06F054",
      image: student2Image
    },
    {
      name: "Saurabh Shekade",
      rollNo: "BE22F06F056",
      image: student3Image
    },
    {
      name: "Chandrashekhar Thakare",
      rollNo: "BE22F06F063",
      image: student4Image
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-b from-primary/5 to-background transition-all duration-300 hover:from-primary/10 hover:to-background/80">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6 transition-all duration-300 hover:bg-primary/20 hover:scale-105">
            <GraduationCap className="w-5 h-5" />
            <span className="font-semibold">Academic Project</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 hover:text-primary transition-colors duration-300">
            About This Project
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto transition-opacity duration-300 hover:opacity-90">
            A student initiative to leverage AI technology for democratizing legal knowledge in India
          </p>
        </div>
      </section>

      {/* College Information */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <Card className="p-12 text-center bg-gradient-to-br from-card to-card/50 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:border-primary">
            <div className="max-w-4xl mx-auto">
              <div className="mb-8">
                <h2 className="text-4xl font-bold mb-2 hover:text-primary transition-colors duration-300">
                  Government College of Engineering, Aurangabad
                </h2>
                <p className="text-xl text-muted-foreground">
                  Chhatrapati Sambhajinagar, Maharashtra
                </p>
              </div>
              <div className="prose prose-lg max-w-none text-muted-foreground">
                <p className="text-lg mb-4 hover:text-foreground transition-colors duration-300">
                  Government College of Engineering Aurangabad Chhatrapati Sambhajinagar(GECA,CS) is an autonomous engineering institute in Maharashtra, India. Established in 1960 and affiliated with Dr. Babasaheb Ambedkar Marathwada University, GECA has been a center of excellence in technical education for over six decades.
                </p>
                <p className="text-lg hover:text-foreground transition-colors duration-300">
                  This project represents our commitment to using cutting-edge technology to solve real-world problems and contribute to society by making legal knowledge accessible to all citizens.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Project Mentor */}
      <section className="py-24 bg-card/50 transition-all duration-300 hover:bg-card/60">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 hover:text-primary transition-colors duration-300">Project Mentor</h2>
            <p className="text-xl text-muted-foreground">Guided by excellence and expertise</p>
          </div>
          <div className="max-w-2xl mx-auto">
            <Card className="p-8 transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl hover:border-primary">
              <div className="flex flex-col items-center text-center">
                <div className="w-32 h-32 rounded-full overflow-hidden mb-6 border-4 border-primary/20 transition-all duration-300 hover:border-primary hover:scale-105">
                  <img
                    src={mentorImage}
                    alt="Prof. Rahul Mannade"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm mb-4 transition-all duration-300 hover:bg-primary/20">
                  <Award className="w-4 h-4" />
                  <span className="font-semibold">Project Mentor</span>
                </div>
                <h3 className="text-2xl font-bold mb-2 hover:text-primary transition-colors duration-300">Prof. Rahul Mannade</h3>
                <p className="text-muted-foreground mb-4">
                  <b>Department of Information Technology</b>
                </p>
                <p className="text-muted-foreground max-w-lg hover:text-foreground transition-colors duration-300">
                  Under the guidance of Prof. Rahul Mannade, this project combines academic rigor with practical application to create an impactful solution for legal knowledge accessibility.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Project Team */}
      <section className="py-24 transition-all duration-300 hover:bg-muted/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 hover:text-primary transition-colors duration-300">Project Team</h2>
            <p className="text-xl text-muted-foreground">
              Dedicated students building the future of legal tech
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {students.map((student, index) => (
              <Card 
                key={index} 
                className="p-6 text-center transition-all duration-300 hover:scale-105 hover:shadow-xl hover:border-primary"
                data-testid={`card-student-${index}`}
              >
                <div className="w-24 h-24 rounded-full overflow-hidden mx-auto mb-4 border-2 border-accent transition-transform duration-300 hover:scale-110">
                  <img
                    src={student.image}
                    alt={student.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-semibold text-lg mb-1 hover:text-primary transition-colors duration-300">{student.name}</h3>
                <p className="text-sm text-muted-foreground font-mono">{student.rollNo}</p>
                <div className="mt-4 pt-4 border-t">
                  <div className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                    <User className="w-3 h-3" />
                    <span>B.E. Student</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Project Overview */}
      <section className="py-24 bg-card/50 transition-all duration-300 hover:bg-card/60">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold mb-8 text-center hover:text-primary transition-colors duration-300">Project Overview</h2>
            <div className="space-y-6">
              <Card className="p-6 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:border-primary">
                <h3 className="font-semibold text-xl mb-3 hover:text-primary transition-colors duration-300">Objective</h3>
                <p className="text-muted-foreground hover:text-foreground transition-colors duration-300">
                  To develop an AI-powered legal advisory system that provides accessible, accurate, and understandable legal guidance to Indian citizens, bridging the gap between complex legal frameworks and everyday people.
                </p>
              </Card>
              <Card className="p-6 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:border-primary">
                <h3 className="font-semibold text-xl mb-3 hover:text-primary transition-colors duration-300">Technology Stack</h3>
                <p className="text-muted-foreground mb-3">
                  This project leverages modern web technologies and artificial intelligence:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="p-3 bg-accent/10 rounded-md transition-all duration-300 hover:bg-accent/20 hover:scale-105">
                    <p className="font-semibold mb-1">Frontend</p>
                    <p className="text-muted-foreground">React, JavaScript</p>
                  </div>
                  <div className="p-3 bg-accent/10 rounded-md transition-all duration-300 hover:bg-accent/20 hover:scale-105">
                    <p className="font-semibold mb-1">Backend</p>
                    <p className="text-muted-foreground">Spring Boot, MongoDB</p>
                  </div>
                  <div className="p-3 bg-accent/10 rounded-md transition-all duration-300 hover:bg-accent/20 hover:scale-105">
                    <p className="font-semibold mb-1">AI Service</p>
                    <p className="text-muted-foreground">Python, Machine Learning</p>
                  </div>
                </div>
              </Card>
              <Card className="p-6 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:border-primary">
                <h3 className="font-semibold text-xl mb-3 hover:text-primary transition-colors duration-300">Impact</h3>
                <p className="text-muted-foreground hover:text-foreground transition-colors duration-300">
                  By making legal knowledge accessible through AI, this project aims to empower citizens with the information they need to understand their rights, navigate legal processes, and make informed decisions without requiring expensive legal consultation.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
