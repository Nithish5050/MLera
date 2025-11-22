import { Link } from "wouter";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Award, Users, Brain } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto max-w-6xl px-4 sm:px-6 py-12 space-y-16">
        <section className="text-center space-y-6">
          <h1 className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-5xl font-bold text-transparent md:text-6xl lg:text-7xl" data-testid="heading-hero">
            Master Machine Learning
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="text-hero-description">
            Interactive learning platform designed to help you understand complex ML
            concepts through hands-on visualizations and guided practice.
          </p>
          <div>
            <Link href="/linear-regression">
              <a data-testid="link-get-started">
                <Button
                  size="lg"
                  variant="default"
                  data-testid="button-get-started"
                >
                  Get Started with Linear Regression
                </Button>
              </a>
            </Link>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: BookOpen,
              title: "Learning Path",
              description: "Structured curriculum from basics to advanced topics",
            },
            {
              icon: Brain,
              title: "Interactive Content",
              description: "Learn by doing with real-time visualizations",
            },
            {
              icon: Award,
              title: "Achievements",
              description: "Track your progress and earn badges",
            },
            {
              icon: Users,
              title: "Community",
              description: "Connect with learners worldwide",
            },
          ].map((feature, index) => (
            <Card key={index} className="border-card-border shadow-lg hover-elevate" data-testid={`card-feature-${index}`}>
              <CardHeader>
                <feature.icon className="h-12 w-12 text-primary mb-4" data-testid={`icon-feature-${index}`} />
                <CardTitle className="text-lg" data-testid={`heading-feature-${index}`}>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground" data-testid={`text-feature-description-${index}`}>
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </section>
      </main>
    </div>
  );
}
