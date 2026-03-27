"use client";

import { motion } from "framer-motion";
import {
  Zap,
  ArrowRight,
  Check,
  Sparkles,
  MessageSquare,
  Phone,
  Mail,
  Bot,
  ShoppingCart,
  CreditCard,
  BarChart3,
  TrendingUp,
  Bell,
  Database,
  Send,
  Star,
  Quote,
  Building2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";

// Custom X icon for problem list
function XIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}

// Data
const stats = [
  { value: "$500M+", label: "Payments Collected" },
  { value: "10,000+", label: "Active Businesses" },
  { value: "99.9%", label: "Collection Rate" },
  { value: "50%", label: "Faster Recovery" },
];

const trustLogos = [
  { name: "Busy Infotech", icon: Building2 },
  { name: "Tally Partners", icon: Building2 },
  { name: "Zoho Books", icon: Building2 },
  { name: "ClearTax", icon: Building2 },
  { name: "Razorpay", icon: Building2 },
];

const testimonials = [
  {
    quote: "We reduced our accounts receivable by 45% in just 3 months. The WhatsApp reminders are a game-changer for Indian businesses.",
    author: "Rajesh Kumar",
    role: "CFO",
    company: "Sharma Textiles Pvt Ltd",
    metric: "45% reduction in AR",
    avatar: "RK",
  },
  {
    quote: "The AI chatbot handles 80% of payment queries automatically. Our finance team can finally focus on strategic work.",
    author: "Priya Patel",
    role: "Operations Director",
    company: "Patel Distributors",
    metric: "80% queries automated",
    avatar: "PP",
  },
  {
    quote: "Integration with Busy was seamless. We were sending reminders within hours of signing up.",
    author: "Amit Shah",
    role: "Managing Director",
    company: "Shah Electronics",
    metric: "Live in 2 hours",
    avatar: "AS",
  },
];

const integrations = [
  { name: "Busy ERP", icon: Database, description: "Seamless sync with Busy Accounting" },
  { name: "WhatsApp Business", icon: MessageSquare, description: "Official WhatsApp API partner" },
  { name: "Google Sheets", icon: BarChart3, description: "Auto-export reports and data" },
  { name: "Razorpay", icon: CreditCard, description: "Payment links and tracking" },
  { name: "Shopify", icon: ShoppingCart, description: "E-commerce order sync" },
  { name: "Zapier", icon: Zap, description: "Connect 5000+ apps" },
];

const pricingPlans = [
  {
    name: "Starter",
    price: "₹1,999",
    period: "/month",
    description: "Perfect for small businesses starting with automation",
    features: [
      "Up to 500 contacts",
      "1,000 WhatsApp messages/month",
      "500 SMS messages/month",
      "Email automation",
      "Basic analytics",
      "Email support",
    ],
    cta: "Start Free Trial",
    popular: false,
  },
  {
    name: "Professional",
    price: "₹4,999",
    period: "/month",
    description: "For growing businesses with advanced needs",
    features: [
      "Up to 2,500 contacts",
      "5,000 WhatsApp messages/month",
      "2,500 SMS messages/month",
      "AI Chatbot included",
      "Advanced analytics",
      "Priority support",
      "Google Sheets sync",
    ],
    cta: "Start Free Trial",
    popular: true,
  },
  {
    name: "Business",
    price: "₹9,999",
    period: "/month",
    description: "Enterprise-grade solution for large operations",
    features: [
      "Unlimited contacts",
      "Unlimited messages",
      "AI Chatbot + E-commerce module",
      "Custom integrations",
      "Dedicated account manager",
      "On-premise deployment option",
      "SLA guarantee",
    ],
    cta: "Contact Sales",
    popular: false,
  },
];

export default function HomePage() {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 sm:py-32">
        {/* Background Effects */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-cyan/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-lime/10 rounded-full blur-3xl" />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            {/* Eyebrow */}
            <div>
              <Badge variant="outline" className="mb-6 px-4 py-1.5 border-cyan/50 bg-cyan/10">
                <Sparkles className="w-3.5 h-3.5 mr-2 text-cyan" />
                <span className="text-cyan">AI-Powered Payment Recovery</span>
              </Badge>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
              Recover Overdue Payments{" "}
              <span className="gradient-text">50% Faster</span>
              <br />
              with Intelligent Reminders
            </h1>

            {/* Subheadline */}
            <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
              Automate payment collection with WhatsApp, SMS, and Email reminders.
              Seamlessly integrates with Busy ERP for hassle-free accounts receivable management.
            </p>

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="w-full sm:w-auto group relative overflow-hidden">
                <span className="relative z-10 flex items-center">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Start Free Trial
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan to-lime opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto">
                Watch Demo
              </Button>
            </div>

            {/* Trust Text */}
            <p className="mt-4 text-sm text-muted-foreground">
              No credit card required • Free 14-day trial • Setup in 5 minutes
            </p>
          </motion.div>

          {/* Stats Row */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold gradient-text">{stat.value}</div>
                <div className="mt-2 text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </motion.div>

          {/* Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mt-20"
          >
            <div className="relative rounded-2xl border border-border bg-card p-2 shadow-2xl overflow-hidden">
              {/* Browser Chrome */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-muted/50">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <div className="flex-1 mx-auto max-w-md">
                  <div className="bg-background rounded-md px-4 py-1.5 text-xs text-muted-foreground text-center border border-border">
                    app.busynotify.in/dashboard
                  </div>
                </div>
              </div>

              {/* Dashboard Content */}
              <div className="p-6 sm:p-8 bg-background">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-card rounded-xl p-6 border border-border">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm text-muted-foreground">Collection Rate</span>
                      <TrendingUp className="w-4 h-4 text-lime" />
                    </div>
                    <div className="text-3xl font-bold">94.2%</div>
                    <Progress value={94.2} className="mt-3 h-2" />
                  </div>

                  <div className="bg-card rounded-xl p-6 border border-border">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm text-muted-foreground">Reminders Sent</span>
                      <Send className="w-4 h-4 text-cyan" />
                    </div>
                    <div className="text-3xl font-bold">12,847</div>
                    <div className="mt-3 text-xs text-lime flex items-center">
                      <ArrowRight className="w-3 h-3 mr-1" />
                      +23% from last month
                    </div>
                  </div>

                  <div className="bg-card rounded-xl p-6 border border-border">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm text-muted-foreground">Recovered Amount</span>
                      <CreditCard className="w-4 h-4 text-cyan" />
                    </div>
                    <div className="text-3xl font-bold">₹2.4Cr</div>
                    <div className="mt-3 text-xs text-lime flex items-center">
                      <ArrowRight className="w-3 h-3 mr-1" />
                      This month
                    </div>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="mt-6 bg-card rounded-xl p-6 border border-border">
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-medium">Recent Payment Reminders</span>
                    <Badge variant="outline" className="text-cyan border-cyan/50">
                      Live
                    </Badge>
                  </div>
                  <div className="space-y-3">
                    {[
                      { name: "Sharma Textiles", amount: "₹45,000", status: "Paid", channel: "WhatsApp" },
                      { name: "Patel Distributors", amount: "₹1,25,000", status: "Pending", channel: "SMS" },
                      { name: "Kumar Electronics", amount: "₹78,500", status: "Sent", channel: "Email" },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan/20 to-lime/20 flex items-center justify-center text-xs font-medium">
                            {item.name.charAt(0)}
                          </div>
                          <div>
                            <div className="text-sm font-medium">{item.name}</div>
                            <div className="text-xs text-muted-foreground">{item.channel}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium">{item.amount}</div>
                          <Badge variant={item.status === "Paid" ? "default" : "outline"} className="text-xs">
                            {item.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-12 border-y border-border bg-card/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-muted-foreground mb-8">
            Trusted by 10,000+ businesses across India
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12">
            {trustLogos.map((logo, index) => (
              <div
                key={index}
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <logo.icon className="w-6 h-6" />
                <span className="text-sm font-medium">{logo.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Problem/Solution Section */}
      <section className="py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Problem Side */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Badge variant="outline" className="mb-4 border-red-500/50 text-red-400">
                The Problem
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                Manual Follow-ups Are{" "}
                <span className="text-red-400">Killing Your Cash Flow</span>
              </h2>
              <div className="space-y-4">
                {[
                  "Hours spent calling customers for payment updates",
                  "Spreadsheets that are never up to date",
                  "Awkward conversations about overdue payments",
                  "Lost revenue from forgotten follow-ups",
                  "No visibility into collection performance",
                ].map((problem, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-red-500/20 flex items-center justify-center mt-0.5">
                      <XIcon className="w-3.5 h-3.5 text-red-400" />
                    </div>
                    <span className="text-muted-foreground">{problem}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Solution Side */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Badge variant="outline" className="mb-4 border-lime/50 text-lime">
                The Solution
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-bold mb-6">
                AI-Powered Automation{" "}
                <span className="gradient-text">Transforms Collections</span>
              </h2>
              <div className="space-y-4">
                {[
                  "Set reminders once, let AI handle the rest",
                  "Real-time sync with Busy ERP accounting data",
                  "Personalized messages that get responses",
                  "WhatsApp, SMS, and Email in one platform",
                  "Complete visibility with analytics dashboard",
                ].map((solution, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-lime/20 flex items-center justify-center mt-0.5">
                      <Check className="w-3.5 h-3.5 text-lime" />
                    </div>
                    <span className="text-foreground">{solution}</span>
                  </div>
                ))}
              </div>

              <Button className="mt-8 group">
                See How It Works
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Bento Grid */}
      <section id="features" className="py-20 sm:py-32 bg-card/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <Badge variant="outline" className="mb-4 border-cyan/50 text-cyan">
              Features
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Everything You Need to{" "}
              <span className="gradient-text">Automate Collections</span>
            </h2>
            <p className="text-muted-foreground">
              A complete suite of tools designed specifically for Indian businesses using Busy Accounting Software.
            </p>
          </motion.div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Large Card - AI Chatbot */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="md:col-span-2 lg:col-span-2 lg:row-span-2"
            >
              <Card className="h-full bg-card border-border hover:border-cyan/50 transition-all duration-300 bento-card overflow-hidden group">
                <CardHeader className="p-8">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan/20 to-cyan/5 flex items-center justify-center mb-4">
                    <Bot className="w-6 h-6 text-cyan" />
                  </div>
                  <CardTitle className="text-2xl">AI Payment Chatbot</CardTitle>
                  <CardDescription className="text-base">
                    Our intelligent chatbot handles payment queries 24/7, reducing support load by 60%. 
                    It understands context, sends payment links, and even negotiates payment plans.
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-8 pt-0">
                  {/* Chat Preview */}
                  <div className="bg-background rounded-xl p-4 space-y-4">
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-cyan/20 flex items-center justify-center text-xs font-medium shrink-0">
                        BN
                      </div>
                      <div className="bg-card rounded-lg rounded-tl-none p-3 max-w-xs">
                        <p className="text-sm">Hi! I see you have an outstanding invoice of ₹45,000. Would you like to make a payment?</p>
                      </div>
                    </div>
                    <div className="flex gap-3 justify-end">
                      <div className="bg-cyan/20 rounded-lg rounded-tr-none p-3 max-w-xs">
                        <p className="text-sm">Yes, can I pay in 2 installments?</p>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-lime/20 flex items-center justify-center text-xs font-medium shrink-0">
                        YO
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-cyan/20 flex items-center justify-center text-xs font-medium shrink-0">
                        BN
                      </div>
                      <div className="bg-card rounded-lg rounded-tl-none p-3 max-w-xs">
                        <p className="text-sm">Of course! I can set up a payment plan. ₹22,500 now and ₹22,500 in 15 days. Shall I send the payment link?</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* WhatsApp Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <Card className="h-full bg-card border-border hover:border-lime/50 transition-all duration-300 bento-card group">
                <CardHeader className="p-6">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-lime/20 to-lime/5 flex items-center justify-center mb-3">
                    <MessageSquare className="w-5 h-5 text-lime" />
                  </div>
                  <CardTitle>WhatsApp Reminders</CardTitle>
                  <CardDescription>
                    95% open rates with personalized WhatsApp messages
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-6 pt-0">
                  <div className="flex items-center gap-2 text-sm text-lime">
                    <Bell className="w-4 h-4" />
                    <span>Official Business API</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* E-commerce Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Card className="h-full bg-card border-border hover:border-purple-500/50 transition-all duration-300 bento-card group">
                <CardHeader className="p-6">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/20 to-purple-500/5 flex items-center justify-center mb-3">
                    <ShoppingCart className="w-5 h-5 text-purple-400" />
                  </div>
                  <CardTitle>E-commerce Module</CardTitle>
                  <CardDescription>
                    Automated order confirmations and shipping updates
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-6 pt-0">
                  <div className="flex items-center gap-2 text-sm text-purple-400">
                    <ShoppingCart className="w-4 h-4" />
                    <span>Shopify & WooCommerce</span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* SMS Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Card className="h-full bg-card border-border hover:border-orange-500/50 transition-all duration-300 bento-card group">
                <CardHeader className="p-6">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500/20 to-orange-500/5 flex items-center justify-center mb-3">
                    <Phone className="w-5 h-5 text-orange-400" />
                  </div>
                  <CardTitle>SMS Campaigns</CardTitle>
                  <CardDescription>
                    Instant reach with transactional SMS
                  </CardDescription>
                </CardHeader>
              </Card>
            </motion.div>

            {/* Email Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <Card className="h-full bg-card border-border hover:border-blue-500/50 transition-all duration-300 bento-card group">
                <CardHeader className="p-6">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-500/5 flex items-center justify-center mb-3">
                    <Mail className="w-5 h-5 text-blue-400" />
                  </div>
                  <CardTitle>Email Automation</CardTitle>
                  <CardDescription>
                    Professional templates with payment links
                  </CardDescription>
                </CardHeader>
              </Card>
            </motion.div>

            {/* Analytics Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              <Card className="h-full bg-card border-border hover:border-cyan/50 transition-all duration-300 bento-card group">
                <CardHeader className="p-6">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan/20 to-cyan/5 flex items-center justify-center mb-3">
                    <BarChart3 className="w-5 h-5 text-cyan" />
                  </div>
                  <CardTitle>Real-time Analytics</CardTitle>
                  <CardDescription>
                    Track collection rates and performance metrics
                  </CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <Badge variant="outline" className="mb-4 border-cyan/50 text-cyan">
              How It Works
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Three Steps to{" "}
              <span className="gradient-text">Automated Collections</span>
            </h2>
            <p className="text-muted-foreground">
              Get started in minutes, not months. Our seamless integration makes setup effortless.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Sync Data",
                description: "Connect Busy ERP in one click. Your customer data syncs automatically and securely.",
                icon: Database,
              },
              {
                step: "02",
                title: "Automate Reminders",
                description: "Set custom reminder schedules. Choose channels, templates, and triggers that work for you.",
                icon: Zap,
              },
              {
                step: "03",
                title: "Monitor & Reconcile",
                description: "Track payments in real-time. Auto-export to Google Sheets for easy reconciliation.",
                icon: BarChart3,
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="text-center"
              >
                <div className="relative inline-flex">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan/20 to-cyan/5 flex items-center justify-center">
                    <item.icon className="w-8 h-8 text-cyan" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-card border border-border flex items-center justify-center text-sm font-bold">
                    {item.step}
                  </div>
                </div>
                <h3 className="mt-6 text-xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 sm:py-32 bg-card/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <Badge variant="outline" className="mb-4 border-lime/50 text-lime">
              Testimonials
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Loved by{" "}
              <span className="gradient-text">10,000+ Businesses</span>
            </h2>
            <p className="text-muted-foreground">
              See how Indian businesses are transforming their payment collection process.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full bg-card border-border hover:border-cyan/50 transition-all duration-300">
                  <CardHeader className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <Quote className="w-8 h-8 text-cyan/30" />
                      <Badge variant="outline" className="border-lime/50 text-lime text-xs">
                        {testimonial.metric}
                      </Badge>
                    </div>
                    <CardDescription className="text-foreground text-base leading-relaxed">
                      &ldquo;{testimonial.quote}&rdquo;
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="p-6 pt-0">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback className="bg-gradient-to-br from-cyan/20 to-lime/20">
                          {testimonial.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{testimonial.author}</div>
                        <div className="text-sm text-muted-foreground">
                          {testimonial.role}, {testimonial.company}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Rating Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 flex flex-wrap items-center justify-center gap-8"
          >
            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="font-medium">4.9/5</span>
              <span className="text-muted-foreground">on Google</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="font-medium">4.8/5</span>
              <span className="text-muted-foreground">on Capterra</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Integrations */}
      <section id="integrations" className="py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <Badge variant="outline" className="mb-4 border-cyan/50 text-cyan">
              Integrations
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Connects with Your{" "}
              <span className="gradient-text">Favorite Tools</span>
            </h2>
            <p className="text-muted-foreground">
              Seamless integrations that work together to automate your workflow.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {integrations.map((integration, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="h-full bg-card border-border hover:border-cyan/50 transition-all duration-300 cursor-pointer group text-center p-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan/20 to-lime/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <integration.icon className="w-6 h-6 text-cyan" />
                  </div>
                  <h3 className="font-medium text-sm">{integration.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{integration.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 sm:py-32 bg-card/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <Badge variant="outline" className="mb-4 border-lime/50 text-lime">
              Pricing
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Simple, Transparent{" "}
              <span className="gradient-text">Pricing</span>
            </h2>
            <p className="text-muted-foreground">
              Choose the plan that fits your business. All plans include a 14-day free trial.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={plan.popular ? "md:-mt-4 md:mb-4" : ""}
              >
                <Card className={`h-full bg-card border-border ${plan.popular ? "border-lime shadow-lg shadow-lime/10" : ""} transition-all duration-300`}>
                  {plan.popular && (
                    <div className="bg-lime text-background text-center py-1.5 text-sm font-medium rounded-t-lg">
                      Most Popular
                    </div>
                  )}
                  <CardHeader className="p-6">
                    <CardTitle>{plan.name}</CardTitle>
                    <CardDescription>{plan.description}</CardDescription>
                    <div className="mt-4">
                      <span className="text-4xl font-bold">{plan.price}</span>
                      <span className="text-muted-foreground">{plan.period}</span>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6 pt-0">
                    <ul className="space-y-3 mb-6">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm">
                          <Check className="w-4 h-4 text-lime shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button
                      className="w-full"
                      variant={plan.popular ? "default" : "outline"}
                    >
                      {plan.cta}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-cyan/20 via-card to-lime/10 border border-border p-8 sm:p-12 lg:p-16 text-center"
          >
            <div className="absolute top-0 left-1/4 w-64 h-64 bg-cyan/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-lime/20 rounded-full blur-3xl" />

            <div className="relative">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
                Ready to Transform Your{" "}
                <span className="gradient-text">Payment Collection?</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
                Join 10,000+ businesses using BusyNotify to recover payments faster with intelligent automation.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg" className="group relative overflow-hidden">
                  <span className="relative z-10 flex items-center">
                    <Sparkles className="w-4 h-4 mr-2" />
                    Start Your Free Trial
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan to-lime opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </Button>
                <Button size="lg" variant="outline">
                  Schedule a Demo
                </Button>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                No credit card required • Free 14-day trial • Cancel anytime
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
