import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, Award, Users, Brain, Target, Zap, TrendingUp, Star } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto max-w-7xl px-6 lg:px-8 py-12 space-y-16">
        <section className="text-center space-y-6">
          <h1 className="text-5xl font-bold md:text-6xl lg:text-7xl" data-testid="heading-hero">
            Master <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600">Machine Learning</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="text-hero-description">
            Interactive learning platform designed to help you understand complex ML
            concepts through hands-on visualizations and guided practice.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/learning-path" data-testid="link-learning-path">
              <Button
                size="lg"
                className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white border-0"
                data-testid="button-learning-path"
              >
                View Learning Path
              </Button>
            </Link>
            <Link href="/linear-regression" data-testid="link-get-started">
              <Button
                size="lg"
                variant="outline"
                className="border-input hover:bg-accent hover:text-accent-foreground"
                data-testid="button-get-started"
              >
                Start with Linear Regression
              </Button>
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
            <Card key={index} className="hover:shadow-lg transition-all" data-testid={`card-feature-${index}`}>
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

        {/* Stats Section */}
        <section className="grid gap-6 md:grid-cols-3">
          <Card className="text-center hover:shadow-lg transition-all">
            <CardContent className="pt-6">
              <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600 mb-2">
                5+
              </div>
              <p className="text-muted-foreground">ML Algorithms</p>
            </CardContent>
          </Card>
          <Card className="text-center hover:shadow-lg transition-all">
            <CardContent className="pt-6">
              <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600 mb-2">
                100%
              </div>
              <p className="text-muted-foreground">Interactive</p>
            </CardContent>
          </Card>
          <Card className="text-center hover:shadow-lg transition-all">
            <CardContent className="pt-6">
              <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600 mb-2">
                Real-time
              </div>
              <p className="text-muted-foreground">Visualizations</p>
            </CardContent>
          </Card>
        </section>

        {/* Why Choose Us */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold text-center text-foreground">Why Learn With MLera?</h2>
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="hover:shadow-lg transition-all">
              <CardHeader>
                <Target className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Hands-On Learning</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  No boring lectures. Build real models, adjust parameters in real-time, and see instant results.
                </p>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-all">
              <CardHeader>
                <Zap className="h-10 w-10 text-pink-500 mb-2" />
                <CardTitle>Instant Feedback</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  See how changing parameters affects your model immediately with live charts and visualizations.
                </p>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-all">
              <CardHeader>
                <TrendingUp className="h-10 w-10 text-primary mb-2" />
                <CardTitle>Progressive Difficulty</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Start with basics, gradually advance to complex topics. Learn at your own pace.
                </p>
              </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-all">
              <CardHeader>
                <Star className="h-10 w-10 text-pink-500 mb-2" />
                <CardTitle>Real-World Examples</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Every concept tied to apps you use daily. Understand the AI behind your favorite products.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
