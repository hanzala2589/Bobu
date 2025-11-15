import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function Timetable() {
  const timeSlots = [
    { time: "06:00–07:30", mon: "Jiu-jitsu", tue: "Karate", wed: "Judo", thu: "Jiu-jitsu", fri: "—", sat: "—", sun: "—" },
    { time: "08:00–10:00", mon: "Muay Thai", tue: "Private tuition", wed: "Private tuition", thu: "Private tuition", fri: "Jiu-jitsu", sat: "Private tuition", sun: "Private tuition" },
    { time: "10:30–12:00", mon: "Private tuition", tue: "Private tuition", wed: "Private tuition", thu: "Private tuition", fri: "Private tuition", sat: "Judo", sun: "Karate" },
    { time: "13:00–14:30", mon: "Open mat / personal practice", tue: "Open mat / personal practice", wed: "Open mat / personal practice", thu: "Open mat / personal practice", fri: "Open mat / personal practice", sat: "Karate", sun: "Judo" },
    { time: "15:00–17:00", mon: "Kids jiu-jitsu", tue: "Kids judo", wed: "Kids karate", thu: "Kids jiu-jitsu", fri: "Kids judo", sat: "Muay Thai", sun: "Jiu-jitsu" },
    { time: "17:30–19:00", mon: "Karate", tue: "Muay Thai", wed: "Judo", thu: "Jiu-jitsu", fri: "Muay Thai", sat: "—", sun: "—" },
    { time: "19:00–21:00", mon: "Jiu-jitsu", tue: "Judo", wed: "Jiu-jitsu", thu: "Karate", fri: "—", sat: "Private tuition", sun: "—" },
  ];

  const getClassStyle = (classType: string) => {
    if (classType === "—") return "text-muted-foreground";
    if (classType.includes("Jiu-jitsu")) return "bg-chart-1/20 font-medium";
    if (classType.includes("Karate")) return "bg-chart-2/20 font-medium";
    if (classType.includes("Judo")) return "bg-chart-3/20 font-medium";
    if (classType.includes("Muay Thai")) return "bg-chart-4/20 font-medium";
    if (classType.includes("Kids")) return "bg-primary/10 font-medium text-primary";
    if (classType.includes("Private")) return "bg-muted/50 text-sm";
    if (classType.includes("Open mat")) return "bg-accent/50 text-sm";
    return "";
  };

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 uppercase tracking-tight">
            Class Timetable
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Our comprehensive weekly schedule offers classes throughout the day to fit your
            lifestyle. All classes are led by expert instructors.
          </p>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-2xl">Weekly Schedule</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto -mx-6 px-6 sm:mx-0 sm:px-0">
              <Table className="min-w-[800px]">
                <TableHeader>
                  <TableRow>
                    <TableHead className="font-bold bg-muted/50 sticky left-0 z-10">Time</TableHead>
                    <TableHead className="font-bold text-center bg-muted/50">Monday</TableHead>
                    <TableHead className="font-bold text-center bg-muted/50">Tuesday</TableHead>
                    <TableHead className="font-bold text-center bg-muted/50">Wednesday</TableHead>
                    <TableHead className="font-bold text-center bg-muted/50">Thursday</TableHead>
                    <TableHead className="font-bold text-center bg-muted/50">Friday</TableHead>
                    <TableHead className="font-bold text-center bg-muted/50">Saturday</TableHead>
                    <TableHead className="font-bold text-center bg-muted/50">Sunday</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {timeSlots.map((slot, index) => (
                    <TableRow key={index} data-testid={`row-timeslot-${index}`}>
                      <TableCell className="font-semibold bg-background sticky left-0 z-10 border-r" data-testid={`cell-time-${index}`}>
                        {slot.time}
                      </TableCell>
                      <TableCell className={`text-center ${getClassStyle(slot.mon)}`} data-testid={`cell-mon-${index}`}>
                        {slot.mon}
                      </TableCell>
                      <TableCell className={`text-center ${getClassStyle(slot.tue)}`} data-testid={`cell-tue-${index}`}>
                        {slot.tue}
                      </TableCell>
                      <TableCell className={`text-center ${getClassStyle(slot.wed)}`} data-testid={`cell-wed-${index}`}>
                        {slot.wed}
                      </TableCell>
                      <TableCell className={`text-center ${getClassStyle(slot.thu)}`} data-testid={`cell-thu-${index}`}>
                        {slot.thu}
                      </TableCell>
                      <TableCell className={`text-center ${getClassStyle(slot.fri)}`} data-testid={`cell-fri-${index}`}>
                        {slot.fri}
                      </TableCell>
                      <TableCell className={`text-center ${getClassStyle(slot.sat)}`} data-testid={`cell-sat-${index}`}>
                        {slot.sat}
                      </TableCell>
                      <TableCell className={`text-center ${getClassStyle(slot.sun)}`} data-testid={`cell-sun-${index}`}>
                        {slot.sun}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-chart-1/20 border border-chart-1/40"></div>
            <span className="text-sm text-muted-foreground">Jiu-jitsu</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-chart-2/20 border border-chart-2/40"></div>
            <span className="text-sm text-muted-foreground">Karate</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-chart-3/20 border border-chart-3/40"></div>
            <span className="text-sm text-muted-foreground">Judo</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-chart-4/20 border border-chart-4/40"></div>
            <span className="text-sm text-muted-foreground">Muay Thai</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-primary/10 border border-primary/40"></div>
            <span className="text-sm text-muted-foreground">Kids Classes</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-muted/50 border border-muted"></div>
            <span className="text-sm text-muted-foreground">Private Tuition</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-accent/50 border border-accent"></div>
            <span className="text-sm text-muted-foreground">Open Mat</span>
          </div>
        </div>

        <div className="mt-12 bg-card rounded-lg p-8">
          <h3 className="text-xl font-semibold mb-4">Important Information</h3>
          <ul className="space-y-2 text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>Please arrive 10 minutes early for your first class to complete registration</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>Private tuition sessions must be booked in advance</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>Open mat sessions are for personal practice and technique refinement</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>Kids classes are for ages 6-14 years old</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
