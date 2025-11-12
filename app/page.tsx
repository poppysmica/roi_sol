"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Sparkles, TrendingUp, Target, Zap } from "lucide-react";

export default function Home() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    company: "",
    role: "",
    industry: "",
    tasks: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Store form data in localStorage
    localStorage.setItem("sollaFormData", JSON.stringify(formData));

    // Navigate to results page
    router.push("/results");
  };

  const isFormValid = formData.company && formData.role && formData.industry && formData.tasks;

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-primary/5">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-12 md:py-20">
        <div className="text-center mb-12 md:mb-16">
          <div className="flex items-center justify-center mb-6">
            <div className="gradient-purple rounded-full p-3">
              <Sparkles className="h-8 w-8 text-white" />
            </div>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-purple-600 to-purple-400 bg-clip-text text-transparent animate-gradient">
            Solla.AI
          </h1>

          <p className="text-2xl md:text-3xl lg:text-4xl font-semibold mb-4 text-foreground">
            Identify your high ROI tasks in seconds
          </p>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Stop wasting time on low-value work. Discover which tasks drive real revenue and prioritize what matters most.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-12 max-w-5xl mx-auto">
          <Card className="border-primary/20 bg-card/50 backdrop-blur">
            <CardHeader>
              <TrendingUp className="h-10 w-10 mb-2 text-primary" />
              <CardTitle>Financial Impact</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                See the dollar value of every task you do each week
              </p>
            </CardContent>
          </Card>

          <Card className="border-primary/20 bg-card/50 backdrop-blur">
            <CardHeader>
              <Target className="h-10 w-10 mb-2 text-primary" />
              <CardTitle>Smart Prioritization</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                AI-powered analysis identifies your highest value activities
              </p>
            </CardContent>
          </Card>

          <Card className="border-primary/20 bg-card/50 backdrop-blur">
            <CardHeader>
              <Zap className="h-10 w-10 mb-2 text-primary" />
              <CardTitle>Instant Roadmap</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Get a 30-day action plan to maximize your impact
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Input Form */}
        <Card className="max-w-3xl mx-auto border-primary/30 shadow-2xl">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl md:text-3xl">Calculate Your Work ROI</CardTitle>
            <CardDescription className="text-base">
              Enter your details below to get started. Takes less than 2 minutes.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Company Name */}
              <div className="space-y-2">
                <Label htmlFor="company" className="text-base">
                  Company Name
                </Label>
                <Input
                  id="company"
                  placeholder="e.g., Acme Corp"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="h-12 text-base"
                  required
                />
              </div>

              {/* Role */}
              <div className="space-y-2">
                <Label htmlFor="role" className="text-base">
                  Your Role
                </Label>
                <Select value={formData.role} onValueChange={(value) => setFormData({ ...formData, role: value })}>
                  <SelectTrigger id="role" className="h-12 text-base">
                    <SelectValue placeholder="Select your role" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Sales">Sales</SelectItem>
                    <SelectItem value="Marketing">Marketing</SelectItem>
                    <SelectItem value="Engineering">Engineering</SelectItem>
                    <SelectItem value="Customer Success">Customer Success</SelectItem>
                    <SelectItem value="Product">Product</SelectItem>
                    <SelectItem value="Design">Design</SelectItem>
                    <SelectItem value="Operations">Operations</SelectItem>
                    <SelectItem value="Finance">Finance</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Industry */}
              <div className="space-y-2">
                <Label htmlFor="industry" className="text-base">
                  Industry
                </Label>
                <Select value={formData.industry} onValueChange={(value) => setFormData({ ...formData, industry: value })}>
                  <SelectTrigger id="industry" className="h-12 text-base">
                    <SelectValue placeholder="Select your industry" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="SaaS">SaaS</SelectItem>
                    <SelectItem value="Enterprise">Enterprise</SelectItem>
                    <SelectItem value="E-commerce">E-commerce</SelectItem>
                    <SelectItem value="Finance">Finance</SelectItem>
                    <SelectItem value="Healthcare">Healthcare</SelectItem>
                    <SelectItem value="Education">Education</SelectItem>
                    <SelectItem value="Startup">Startup</SelectItem>
                    <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Tasks */}
              <div className="space-y-2">
                <Label htmlFor="tasks" className="text-base">
                  Your Weekly Tasks
                </Label>
                <Textarea
                  id="tasks"
                  placeholder="Enter your tasks (one per line):&#10;- Prepare sales demo for Acme Corp&#10;- Write blog post about product features&#10;- Review pull requests&#10;- Customer onboarding call&#10;- Team standup meetings"
                  value={formData.tasks}
                  onChange={(e) => setFormData({ ...formData, tasks: e.target.value })}
                  className="min-h-[200px] text-base font-mono"
                  required
                />
                <p className="text-sm text-muted-foreground">
                  Tip: Be specific! Better: "Sales demo for Fortune 500 prospect" vs "Meeting"
                </p>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full h-14 text-lg font-semibold gradient-purple hover:opacity-90 transition-opacity"
                disabled={!isFormValid}
              >
                <Sparkles className="mr-2 h-5 w-5" />
                Calculate My ROI
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Trust Indicators */}
        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground mb-4">
            Trusted by professionals at leading companies
          </p>
          <div className="flex items-center justify-center gap-8 text-muted-foreground/50">
            <span className="font-semibold">Microsoft</span>
            <span className="font-semibold">Salesforce</span>
            <span className="font-semibold">Stripe</span>
            <span className="font-semibold">Notion</span>
          </div>
        </div>
      </div>
    </div>
  );
}
