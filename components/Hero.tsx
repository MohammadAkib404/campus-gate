import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, Users, UserCog, Layers3 } from "lucide-react";

const data = [
  {
    title: "Role-Based Access",
    desc: "Granular permissions for Admin, Teacher, and Student accounts.",
    icon: ShieldCheck,
  },
  {
    title: "Secure Authentication",
    desc: "Protected login sessions with modern authentication workflows.",
    icon: UserCog,
  },
  {
    title: "User Management",
    desc: "Create, update, and manage users from a centralized dashboard.",
    icon: Users,
  },
  {
    title: "Scalable Foundation",
    desc: "Built to support future modules like courses, attendance, and assignments.",
    icon: Layers3,
  },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-50 via-white to-white" />

      <div className="absolute left-1/2 top-0 -z-10 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-slate-200/40 blur-3xl" />

      <div className="max-w-6xl mx-auto px-6 pt-28 pb-32 flex flex-col items-center text-center">
        {/* Badge */}
        <div className="inline-flex items-center rounded-full border bg-white px-5 py-2 text-sm text-muted-foreground shadow-sm">
          Role-Based University Management System
        </div>

        {/* Hero Content */}
        <div className="max-w-5xl mt-14">
          <h1 className="text-5xl sm:text-7xl lg:text-[84px] font-bold tracking-[-0.04em] leading-[0.95] text-slate-900">
            Manage Campus Access
            <br />
            With Confidence
          </h1>

          <p className="mt-8 max-w-2xl mx-auto text-lg text-muted-foreground leading-8">
            A secure university management platform with Admin, Teacher, and Student access controls, built for scalability and simplicity.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mt-12">
            <Button size="lg" className="rounded-xl px-8 py-6 text-base">
              Get Started
            </Button>

            <Button variant="outline" size="lg" className="rounded-xl px-8 py-6 text-base">
              View Repository
            </Button>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-20 w-full">
          {data.map((item, index) => {
            const Icon = item.icon;

            return (
              <Card key={index} className="border-border/60 shadow-none hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center mb-3">
                    <Icon className="h-5 w-5 text-slate-700" />
                  </div>

                  <CardTitle className="text-base">{item.title}</CardTitle>
                </CardHeader>

                <CardContent>
                  <p className="text-sm leading-7 text-muted-foreground">{item.desc}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
