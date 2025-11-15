import { Card, CardContent } from "@/components/ui/card";
import jiujitsuImage from "@assets/generated_images/Jiu-jitsu_training_demonstration_d2ad7dbb.png";
import karateImage from "@assets/generated_images/Karate_technique_demonstration_3c4f06a3.png";
import judoImage from "@assets/generated_images/Judo_throw_technique_0b87b5a9.png";
import muayThaiImage from "@assets/generated_images/Muay_Thai_training_session_af16c87b.png";
import fitnessImage from "@assets/generated_images/Combat_sports_fitness_training_14abc972.png";
import selfDefenseImage from "@assets/generated_images/Self-defense_course_instruction_92e3582f.png";

export default function MartialArts() {
  const disciplines = [
    {
      name: "Jiu-Jitsu",
      image: jiujitsuImage,
      description:
        "Brazilian Jiu-Jitsu is a grappling-based martial art focusing on ground fighting and submission techniques. Our instructors teach both gi and no-gi styles, emphasizing technique, leverage, and strategy over brute strength. Perfect for self-defense and competition.",
    },
    {
      name: "Karate",
      image: karateImage,
      description:
        "Traditional karate combines powerful striking techniques, blocks, and kata (forms) with mental discipline. Our karate program develops speed, precision, and power through structured training. Students learn practical self-defense while building confidence and respect.",
    },
    {
      name: "Judo",
      image: judoImage,
      description:
        "Judo is the art of throws and takedowns, using an opponent's momentum against them. Our judo classes teach throwing techniques, groundwork, and competitive strategies. Excellent for building core strength, balance, and explosive power while mastering the gentle way.",
    },
    {
      name: "Muay Thai",
      image: muayThaiImage,
      description:
        "Known as the 'Art of Eight Limbs', Muay Thai utilizes punches, kicks, elbows, and knees in a devastating striking system. Our classes develop cardiovascular fitness, power, and striking precision. Learn authentic techniques from certified instructors in a supportive environment.",
    },
    {
      name: "Fitness Training",
      image: fitnessImage,
      description:
        "Our specialized fitness program is designed for combat athletes, focusing on strength, conditioning, and endurance. Work with qualified fitness coaches who understand the unique demands of martial arts. Build explosive power, flexibility, and mental toughness.",
    },
    {
      name: "Self-Defence Courses",
      image: selfDefenseImage,
      description:
        "Our comprehensive self-defense courses teach practical techniques for real-world situations. The six-week beginner program covers awareness, de-escalation, and effective physical responses. Gain confidence and skills to protect yourself and others in a supportive learning environment.",
    },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 uppercase tracking-tight">
            Martial Arts We Teach
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Explore our diverse range of martial arts disciplines. Each program is taught by
            certified expert instructors with years of experience and a passion for teaching.
          </p>
        </div>

        <div className="space-y-16">
          {disciplines.map((discipline, index) => (
            <div
              key={discipline.name}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${
                index % 2 === 1 ? "lg:grid-flow-dense" : ""
              }`}
            >
              <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                <img
                  src={discipline.image}
                  alt={`${discipline.name} training at DoBu Martial Arts`}
                  className="w-full h-[400px] object-cover rounded-lg"
                />
              </div>
              <Card className="hover-elevate" data-testid={`card-discipline-${index}`}>
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold mb-4" data-testid={`text-discipline-name-${index}`}>{discipline.name}</h2>
                  <p className="text-base text-muted-foreground leading-relaxed" data-testid={`text-discipline-desc-${index}`}>
                    {discipline.description}
                  </p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
