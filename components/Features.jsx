"use client";

import { useEffect, useState } from "react";
import {
  Shield,
  GitBranch,
  Users,
  Trash2,
  Database,
  ShieldCheck,
  Zap,
  Layers,
  Code2,
  HelpCircle,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import AuthButtons from "./AuthButtons";
import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";

export default function Features() {
  const [stars, setStars] = useState(null);

  useEffect(() => {
    async function fetchStars() {
      try {
        const res = await fetch(
          "https://api.github.com/repos/rimu-7/githubrepo-remover-manager"
        );
        const data = await res.json();
        if (data.stargazers_count !== undefined)
          setStars(data.stargazers_count);
      } catch (err) {
        console.error("Failed to fetch stars:", err);
      }
    }
    fetchStars();
  }, []);

  const features = [
    {
      icon: <GitBranch className="w-8 h-8" />,
      title: "Repository Overview",
      description:
        "A clean view of all your GitHub repositories — stars, forks, visibility, and size at a glance.",
      gradient: "from-sky-500 via-indigo-500 to-purple-500",
    },
    {
      icon: <Trash2 className="w-8 h-8" />,
      title: "Safe Bulk Deletion",
      description:
        "Select multiple repositories and delete them securely with confirmation to prevent mistakes.",
      gradient: "from-rose-500 via-pink-500 to-fuchsia-500",
    },
    {
      icon: <Database className="w-8 h-8" />,
      title: "Skeleton Loading",
      description:
        "Smooth loading state with skeleton placeholders for a polished user experience.",
      gradient: "from-cyan-400 via-blue-500 to-indigo-500",
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "OAuth Secure",
      description:
        "All actions occur via GitHub OAuth — your credentials are safe and never stored.",
      gradient: "from-blue-500 via-indigo-500 to-cyan-500",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Team Friendly",
      description:
        "Ideal for teams managing multiple repos — collaborate efficiently with shared workflows.",
      gradient: "from-fuchsia-500 via-purple-500 to-indigo-500",
    },
    {
      icon: <Layers className="w-8 h-8" />,
      title: "Detailed Repo Metrics",
      description:
        "View every repo’s stars, forks, size (MB), and creation date for smarter decisions.",
      gradient: "from-lime-400 via-emerald-500 to-teal-500",
    },
  ];

  return (
    <div className="relative z-10 max-w-6xl mx-auto">
      {/* 🌟 Hero Section */}
      <section className=" text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          {/* Heading */}
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-snug tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-sky-400 to-purple-500">
            Manage Your GitHub Repositories Effortlessly
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl rounded-xl border backdrop-blur-sm px-4 py-2 text-gray-700 dark:text-gray-300 mb-6">
            A secure and intuitive dashboard to view, analyze, and manage all
            your GitHub repositories in one place. Quickly see stars, forks,
            size, and creation dates, select multiple repositories, and delete
            them safely with confirmation prompts.
          </p>

          {/* Additional Description */}
          <p className="text-md md:text-lg rounded-xl border backdrop-blur-sm px-4 py-2 text-gray-600 dark:text-gray-400 mb-8">
            Built for developers and teams, this app integrates directly with
            GitHub via OAuth. Your credentials remain private, and all actions
            happen securely without storing any sensitive data. The interface is
            fully responsive, supports dark mode, and provides detailed metrics
            to help you make informed decisions.
          </p>
        </motion.div>
      </section>

      {/* ⚙️ Features */}
      <section className="py-24 px-4">
        <div className="container mx-auto ">
          <div className="text-center flex flex-col gap-4">
            <span className="mb-4 px-5 py-3 text-5xl  font-bold text-indigo-500 dark:text-indigo-300">
              ✨ Features
            </span>
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-indigo-300 to-sky-400 bg-clip-text text-transparent">
              What Makes It Special
            </h2>
            <p className="text-lg text-gray-700 mb-10 dark:text-gray-400 max-w-3xl mx-auto">
              Developer-focused tools that make repository management simple,
              fast, and secure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="h-full"
              >
                <Card className="group relative h-full overflow-hidden border border-white/10 dark:bg-black/20 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-indigo-500/30 hover:shadow-2xl hover:shadow-indigo-500/10">
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 via-indigo-500/0 to-indigo-500/0 transition-all duration-500 group-hover:from-indigo-500/5 group-hover:to-purple-500/10" />

                  <CardContent className="relative flex flex-col items-start justify-start gap-5 p-6 md:p-8">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${feature.gradient} shadow-lg ring-1 ring-white/20 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
                    >
                      <div className="text-white drop-shadow-md">
                        {feature.icon}
                      </div>
                    </div>

                    <div className="w-full space-y-2 text-left">
                      <h3 className="text-2xl font-bold tracking-tight transition-colors group-hover:text-indigo-300">
                        {feature.title}
                      </h3>
                      <p className="text-sm leading-relaxed dark:text-zinc-400">
                        {feature.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* 📝 About This App */}
      <section className="w-full max-w-4xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold bg-gradient-to-r from-indigo-400 via-sky-300 to-purple-400 bg-clip-text text-transparent inline-block">
            About This App
          </h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            A powerful tool designed for developers to manage, clean, and
            organize their GitHub repositories with ease and security.
          </p>
        </div>

        {/* Accordion Container */}
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6">
          <Accordion type="single" collapsible className="w-full">
            {/* Item 1: Overview */}
            <AccordionItem value="item-1" className="border-b-white/10">
              <AccordionTrigger className="hover:no-underline hover:text-indigo-400 transition-colors">
                <span className="flex items-center gap-3 text-lg font-medium">
                  <Layers className="w-5 h-5 text-indigo-400" />
                  What does this app do?
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-gray-400 leading-relaxed text-base">
                This application is designed to help developers manage their
                GitHub repositories efficiently. It solves the pain point of
                manual repository management by allowing you to view all your
                projects in one dashboard, analyze key metrics (stars, forks,
                size), and safely delete single or multiple repositories at
                once.
              </AccordionContent>
            </AccordionItem>

            {/* Item 2: Features */}
            <AccordionItem value="item-2" className="border-b-white/10">
              <AccordionTrigger className="hover:no-underline hover:text-sky-400 transition-colors">
                <span className="flex items-center gap-3 text-lg font-medium">
                  <Zap className="w-5 h-5 text-sky-400" />
                  Key Features & Capabilities
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-gray-400 leading-relaxed text-base">
                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    <strong>Bulk Deletion:</strong> Select multiple unused
                    repositories and delete them in one click.
                  </li>
                  <li>
                    <strong>Smart Sorting:</strong> Automatically sorts repos
                    from latest to oldest so you see active projects first.
                  </li>
                  <li>
                    <strong>Safety First:</strong> Includes confirmation modals
                    and safety checks to prevent accidental data loss.
                  </li>
                  <li>
                    <strong>Visual Insights:</strong> Clear indicators for fork
                    counts, star ratings, and repository size.
                  </li>
                </ul>
              </AccordionContent>
            </AccordionItem>

            {/* Item 3: Security (New/Refined) */}
            <AccordionItem value="item-3" className="border-b-white/10">
              <AccordionTrigger className="hover:no-underline hover:text-emerald-400 transition-colors">
                <span className="flex items-center gap-3 text-lg font-medium">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  Is it secure?
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-gray-400 leading-relaxed text-base">
                Yes. Everything runs directly through{" "}
                <strong>GitHub OAuth</strong>. We do not store your password or
                personal access tokens on our servers. The app operates as a
                stateless interface between you and GitHub's API, ensuring your
                credentials remain private and secure at all times.
              </AccordionContent>
            </AccordionItem>

            {/* Item 4: Tech Stack (New) */}
            <AccordionItem value="item-4" className="border-b-white/10">
              <AccordionTrigger className="hover:no-underline hover:text-purple-400 transition-colors">
                <span className="flex items-center gap-3 text-lg font-medium">
                  <Code2 className="w-5 h-5 text-purple-400" />
                  Built With
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-gray-400 leading-relaxed text-base">
                This project is built using modern web technologies for
                performance and reliability:
                <div className="flex flex-wrap gap-2 mt-3">
                  {[
                    "Next.js 15",
                    "Tailwind CSS",
                    "Shadcn UI",
                    "NextAuth.js",
                    "Framer Motion",
                  ].map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-white/10 rounded text-xs text-white"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* Item 5: Usage (New) */}
            <AccordionItem value="item-5" className="border-none">
              <AccordionTrigger className="hover:no-underline hover:text-orange-400 transition-colors">
                <span className="flex items-center gap-3 text-lg font-medium">
                  <HelpCircle className="w-5 h-5 text-orange-400" />
                  Who is this for?
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-gray-400 leading-relaxed text-base">
                This tool is ideal for <strong>Solo Developers</strong> looking
                to clean up their portfolio, <strong>Maintainers</strong> who
                need to prune stale forks, and <strong>Teams</strong> wanting a
                quick overview of their repository landscape without navigating
                complex settings menus.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>
    </div>
  );
}
