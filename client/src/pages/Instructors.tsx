import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import mauricioImage from "@assets/generated_images/Mauricio_Gomez_instructor_portrait_6dfd8c8a.png";
import sarahImage from "@assets/generated_images/Sarah_Nova_instructor_portrait_21dd90a4.png";
import guyImage from "@assets/generated_images/Guy_Victory_instructor_portrait_ec60b6c8.png";
import morrisImage from "@assets/generated_images/Morris_Davis_instructor_portrait_9bc69dff.png";
import traciImage from "@assets/generated_images/Traci_Santiago_instructor_portrait_229abee3.png";
import harpreetImage from "@assets/generated_images/Harpreet_Kaur_instructor_portrait_255e2f43.png";

export default function Instructors() {
  const instructors = [
    {
      name: "Mauricio Gomez",
      role: "Gym Owner / Head Martial Arts Coach",
      image: mauricioImage,
      credentials: [
        "4th Dan Blackbelt Judo",
        "3rd Dan Blackbelt Jiu-jitsu",
        "1st Dan Blackbelt Karate",
        "Accredited Muay Thai Coach",
      ],
      description: "Coaches in all martial arts disciplines",
    },
    {
      name: "Sarah Nova",
      role: "Assistant Martial Arts Coach",
      image: sarahImage,
      credentials: ["5th Dan Karate"],
      description: "Expert karate instructor specializing in traditional forms and kumite",
    },
    {
      name: "Guy Victory",
      role: "Assistant Martial Arts Coach",
      image: guyImage,
      credentials: ["2nd Dan Blackbelt Jiu-jitsu", "1st Dan Blackbelt Judo"],
      description: "Specialist in grappling and ground fighting techniques",
    },
    {
      name: "Morris Davis",
      role: "Assistant Martial Arts Coach",
      image: morrisImage,
      credentials: ["Accredited Muay Thai Coach", "3rd Dan Blackbelt Karate"],
      description: "Striking specialist with expertise in Muay Thai and karate",
    },
    {
      name: "Traci Santiago",
      role: "Fitness Coach",
      image: traciImage,
      credentials: [
        "BSc in Sports Science",
        "Qualified in Health and Nutrition",
        "Strength & Conditioning Specialist",
      ],
      description: "Specializes in strength and conditioning for combat athletes",
    },
    {
      name: "Harpreet Kaur",
      role: "Fitness Coach",
      image: harpreetImage,
      credentials: ["BSc in Physiotherapy", "MSc in Sports Science"],
      description: "Expert in injury prevention and sports performance optimization",
    },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 uppercase tracking-tight">
            Our Expert Instructors
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Meet our team of highly qualified martial arts and fitness professionals. Each
            instructor brings years of experience and a passion for helping students achieve
            their goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {instructors.map((instructor, index) => (
            <Card key={index} className="hover-elevate" data-testid={`card-instructor-${index}`}>
              <CardHeader className="text-center pb-4">
                <div className="flex justify-center mb-4">
                  <Avatar className="w-48 h-48">
                    <AvatarImage
                      src={instructor.image}
                      alt={`${instructor.name} - ${instructor.role}`}
                    />
                    <AvatarFallback className="text-4xl">
                      {instructor.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                </div>
                <CardTitle className="text-2xl mb-1" data-testid={`text-instructor-name-${index}`}>
                  {instructor.name}
                </CardTitle>
                <div className="text-sm text-primary font-medium">{instructor.role}</div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground text-center leading-relaxed" data-testid={`text-instructor-bio-${index}`}>
                  {instructor.description}
                </p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {instructor.credentials.map((credential, credIndex) => (
                    <Badge
                      key={credIndex}
                      variant="secondary"
                      className="text-xs"
                      data-testid={`badge-credential-${index}-${credIndex}`}
                    >
                      {credential}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 bg-card rounded-lg p-8 text-center">
          <h3 className="text-2xl font-semibold mb-4">Train with the Best</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Our instructors are committed to providing safe, effective, and inspiring training
            for students of all levels. Whether you're a complete beginner or an experienced
            martial artist, our team will help you reach your full potential.
          </p>
        </div>
      </div>
    </div>
  );
}
