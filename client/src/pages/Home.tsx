import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Users, Award, Clock } from "lucide-react";
import heroImage from "@assets/generated_images/Homepage_hero_martial_arts_action_53613eaa.png";

export default function Home() {
  return (
    <div className="min-h-screen">
      <section
        className="relative h-[500px] sm:h-[600px] lg:h-[700px] bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80" />
        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 tracking-tight uppercase leading-tight">
              Transform Your Body & Mind
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-white/90 mb-6 sm:mb-8 leading-relaxed">
              Join DoBu Martial Arts and master the disciplines of Jiu-jitsu, Karate, Judo,
              and Muay Thai. Expert instruction for all skill levels in a supportive,
              professional environment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/membership" data-testid="link-view-membership">
                <Button
                  size="lg"
                  variant="default"
                  className="w-full sm:w-auto text-base px-8 backdrop-blur-md"
                  data-testid="button-view-membership"
                >
                  View Membership
                </Button>
              </Link>
              <Link href="/timetable" data-testid="link-view-timetable">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto text-base px-8 backdrop-blur-md bg-background/10 border-white/30 text-white hover:bg-background/20"
                  data-testid="button-view-timetable"
                >
                  Class Timetable
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="hover-elevate">
            <CardContent className="p-6 text-center">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-primary/10 rounded-full">
                  <Award className="h-8 w-8 text-primary" />
                </div>
              </div>
              <div className="text-3xl font-bold text-foreground mb-2" data-testid="stat-years">15+</div>
              <div className="text-sm text-muted-foreground">Years Operating</div>
            </CardContent>
          </Card>

          <Card className="hover-elevate">
            <CardContent className="p-6 text-center">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-primary/10 rounded-full">
                  <Users className="h-8 w-8 text-primary" />
                </div>
              </div>
              <div className="text-3xl font-bold text-foreground mb-2" data-testid="stat-members">500+</div>
              <div className="text-sm text-muted-foreground">Active Members</div>
            </CardContent>
          </Card>

          <Card className="hover-elevate">
            <CardContent className="p-6 text-center">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-primary/10 rounded-full">
                  <Clock className="h-8 w-8 text-primary" />
                </div>
              </div>
              <div className="text-3xl font-bold text-foreground mb-2" data-testid="stat-classes">40+</div>
              <div className="text-sm text-muted-foreground">Weekly Classes</div>
            </CardContent>
          </Card>

          <Card className="hover-elevate">
            <CardContent className="p-6 text-center">
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-primary/10 rounded-full">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
              </div>
              <div className="text-3xl font-bold text-foreground mb-2" data-testid="stat-instructors">6</div>
              <div className="text-sm text-muted-foreground">Expert Instructors</div>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Martial Arts We Teach</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choose from our diverse range of martial arts disciplines, each taught by
              certified expert instructors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Jiu-Jitsu", desc: "Ground fighting and submission techniques" },
              { name: "Karate", desc: "Striking and traditional forms" },
              { name: "Judo", desc: "Throws and grappling mastery" },
              { name: "Muay Thai", desc: "The art of eight limbs" },
            ].map((art) => (
              <Card key={art.name} className="hover-elevate">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{art.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{art.desc}</p>
                  <Link href="/martial-arts" data-testid={`link-learn-${art.name.toLowerCase()}`}>
                    <Button variant="outline" size="sm" className="w-full" data-testid={`button-learn-${art.name.toLowerCase()}`}>
                      Learn More
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6 uppercase tracking-tight">
            Join DoBu Martial Arts Today!
          </h2>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            Start your martial arts journey with flexible membership options, expert
            instruction, and a welcoming community. Begin your transformation today.
          </p>
          <Link href="/account" data-testid="link-create-account">
            <Button size="lg" variant="default" className="text-base px-12" data-testid="button-create-account">
              Create Your Account
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
