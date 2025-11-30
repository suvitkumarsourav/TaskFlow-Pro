import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import Navbar from '@/components/Navbar';
import { CheckSquare, Zap, Users, Shield } from 'lucide-react';

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navbar />
      
      <main>
        <section className="container mx-auto px-4 py-20 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
              Streamline Your Team's Workflow
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              TaskFlow Pro helps teams organize, track, and complete projects efficiently. 
              Collaborate seamlessly and boost productivity with our intuitive task management platform.
            </p>
            <div className="flex gap-4 justify-center">
              <Link to="/register">
                <Button size="lg" className="bg-gradient-primary hover:opacity-90 transition-opacity shadow-strong">
                  Start Free Trial
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-20">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-6 hover:shadow-soft transition-shadow">
              <div className="h-12 w-12 rounded-lg bg-gradient-primary flex items-center justify-center mb-4">
                <CheckSquare className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Task Management</h3>
              <p className="text-muted-foreground">
                Create, organize, and track tasks with ease. Set priorities and deadlines.
              </p>
            </Card>

            <Card className="p-6 hover:shadow-soft transition-shadow">
              <div className="h-12 w-12 rounded-lg bg-gradient-primary flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Fast & Intuitive</h3>
              <p className="text-muted-foreground">
                Lightning-fast interface designed for productivity and ease of use.
              </p>
            </Card>

            <Card className="p-6 hover:shadow-soft transition-shadow">
              <div className="h-12 w-12 rounded-lg bg-gradient-primary flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Team Collaboration</h3>
              <p className="text-muted-foreground">
                Work together seamlessly with your team on shared projects.
              </p>
            </Card>

            <Card className="p-6 hover:shadow-soft transition-shadow">
              <div className="h-12 w-12 rounded-lg bg-gradient-primary flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Secure & Reliable</h3>
              <p className="text-muted-foreground">
                Enterprise-grade security to keep your data safe and protected.
              </p>
            </Card>
          </div>
        </section>

        <section className="container mx-auto px-4 py-20 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-4xl font-bold mb-6">Ready to boost your productivity?</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join thousands of teams already using TaskFlow Pro to manage their projects.
            </p>
            <Link to="/register">
              <Button size="lg" className="bg-gradient-primary hover:opacity-90 transition-opacity shadow-strong">
                Get Started Now
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; 2024 TaskFlow Pro. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
