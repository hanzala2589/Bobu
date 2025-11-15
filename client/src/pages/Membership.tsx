import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function Membership() {
  const memberships = [
    {
      type: "Basic (1 martial art – 2 sessions per week) – monthly fee",
      price: "£25.00",
    },
    {
      type: "Intermediate (1 martial art – 3 sessions per week) – monthly fee",
      price: "£35.00",
      popular: true,
    },
    {
      type: "Advanced (any 2 martial arts – 5 sessions per week) – monthly fee",
      price: "£45.00",
    },
    {
      type: "Elite (Unlimited classes)",
      price: "£60.00",
    },
    {
      type: "Private martial arts tuition – per hour",
      price: "£15.00",
    },
    {
      type: "Junior membership – can attend all-kids martial arts sessions",
      price: "£25.00",
    },
  ];

  const specialistCourses = [
    {
      course: "Six-week beginners' self-defence course (2 × 1-hour session per week)",
      price: "£180.00",
    },
    {
      course: "Use of fitness room – per visit",
      price: "£6.00",
    },
    {
      course: "Personal fitness training – per hour",
      price: "£35.00",
    },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 uppercase tracking-tight">
            Membership & Prices
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Flexible membership options to suit your goals and schedule. All memberships
            include access to our expert instructors and professional facilities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Membership Options</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto -mx-6 px-6 sm:mx-0 sm:px-0">
                <Table className="min-w-[500px]">
                  <TableHeader>
                    <TableRow>
                      <TableHead className="font-semibold">Membership Type</TableHead>
                      <TableHead className="font-semibold text-right">Price</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {memberships.map((membership, index) => (
                      <TableRow
                        key={index}
                        className={`${
                          membership.popular
                            ? "bg-primary/5 border-l-4 border-l-primary"
                            : index % 2 === 0
                            ? "bg-muted/30"
                            : ""
                        } hover-elevate`}
                        data-testid={`row-membership-${index}`}
                      >
                        <TableCell className="font-medium" data-testid={`cell-membership-type-${index}`}>
                          {membership.type}
                          {membership.popular && (
                            <span className="ml-2 text-xs text-primary font-semibold">
                              MOST POPULAR
                            </span>
                          )}
                        </TableCell>
                        <TableCell className="text-right font-semibold tabular-nums" data-testid={`cell-membership-price-${index}`}>
                          {membership.price}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Specialist Courses & Fitness Training</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto -mx-6 px-6 sm:mx-0 sm:px-0">
                <Table className="min-w-[500px]">
                  <TableHeader>
                    <TableRow>
                      <TableHead className="font-semibold">Course / Service</TableHead>
                      <TableHead className="font-semibold text-right">Price</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {specialistCourses.map((course, index) => (
                      <TableRow
                        key={index}
                        className={`${
                          index % 2 === 0 ? "bg-muted/30" : ""
                        } hover-elevate`}
                        data-testid={`row-course-${index}`}
                      >
                        <TableCell className="font-medium" data-testid={`cell-course-name-${index}`}>{course.course}</TableCell>
                        <TableCell className="text-right font-semibold tabular-nums" data-testid={`cell-course-price-${index}`}>
                          {course.price}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/account" data-testid="link-create-account">
            <Button size="lg" variant="default" className="w-full sm:w-auto px-12" data-testid="button-create-account">
              Create Account
            </Button>
          </Link>
          <Link href="/account" data-testid="link-purchase-membership">
            <Button size="lg" variant="outline" className="w-full sm:w-auto px-12" data-testid="button-purchase-membership">
              Purchase Membership
            </Button>
          </Link>
        </div>

        <div className="mt-16 bg-card rounded-lg p-8">
          <h3 className="text-xl font-semibold mb-4">Membership Benefits</h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>Access to all scheduled classes within your membership tier</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>Expert instruction from certified martial arts professionals</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>Use of professional training facilities and equipment</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>Supportive community of martial artists at all skill levels</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>No joining fees or long-term contracts</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>Flexible options to upgrade or change membership anytime</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
