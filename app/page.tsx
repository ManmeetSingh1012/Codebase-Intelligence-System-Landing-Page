"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Boxes,
  Braces,
  Check,
  ChevronRight,
  CirclePlay,
  Code2,
  FileCode2,
  GitBranch,
  Menu,
  Network,
  Search,
  Sparkles,
  Workflow,
  X,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const navItems = ["Features", "How it Works", "Architecture", "Demo"];

const metrics = [
  { value: "1,200+", label: "files indexed", icon: FileCode2 },
  { value: "2x", label: "better retrieval relevance", icon: Zap },
  { value: "60%", label: "fewer redundant embeddings", icon: Boxes },
  { value: "Cross-file", label: "dependency tracing", icon: GitBranch },
];

const features = [
  {
    icon: Search,
    title: "Semantic Code Search",
    copy: "Search code by intent, not just keywords, using OpenAI embeddings and vector search.",
  },
  {
    icon: Network,
    title: "Dependency Graph Retrieval",
    copy: "Trace imports, function calls, and execution paths across multiple files using AST-based analysis.",
  },
  {
    icon: Sparkles,
    title: "RAG-Powered Answers",
    copy: "Generate context-aware explanations grounded in actual source code instead of hallucinated summaries.",
  },
  {
    icon: Boxes,
    title: "Incremental Indexing",
    copy: "Detect file changes and re-index only modified chunks to reduce embedding cost and processing time.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

function GithubIcon({ className = "size-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 .7A11.5 11.5 0 0 0 8.36 23.1c.58.1.79-.25.79-.56v-2.23c-3.23.7-3.91-1.37-3.91-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.72 1.27 3.39.97.1-.75.4-1.27.74-1.56-2.58-.3-5.29-1.29-5.29-5.69 0-1.26.45-2.28 1.2-3.09-.12-.29-.52-1.47.11-3.05 0 0 .98-.31 3.16 1.18a10.95 10.95 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.64 1.58.24 2.76.12 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.72 5.39-5.3 5.68.42.36.79 1.07.79 2.16v3.25c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .7Z" />
    </svg>
  );
}

function Logo() {
  return (
    <a href="#" className="flex items-center gap-2.5">
      <span className="relative grid size-8 place-items-center overflow-hidden rounded-[10px] border border-blue-400/30 bg-blue-500/10">
        <span className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-violet-500/20" />
        <Braces className="relative size-4 text-blue-200" strokeWidth={2.2} />
      </span>
      <span className="text-sm font-semibold tracking-[-0.02em] text-white">
        Code Intelligence <span className="text-white/45">AI</span>
      </span>
    </a>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#030304] text-white">
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="grid-mask absolute inset-0" />
        <div className="noise absolute inset-0 opacity-[0.035]" />
        <div className="absolute -top-56 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-blue-600/[0.14] blur-[130px]" />
        <div className="absolute top-16 left-[64%] h-[420px] w-[420px] rounded-full bg-violet-600/[0.09] blur-[120px]" />
      </div>

      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-[#030304]/70 backdrop-blur-xl">
        <nav className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-5 lg:px-8">
          <Logo />

          <div className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replaceAll(" ", "-")}`}
                className="text-[13px] font-medium text-white/50 transition-colors hover:text-white"
              >
                {item}
              </a>
            ))}
            <a
              href="https://github.com"
              className="text-[13px] font-medium text-white/50 transition-colors hover:text-white"
            >
              GitHub
            </a>
          </div>

          <Button asChild size="sm" className="hidden md:inline-flex">
            <a href="https://github.com">
              <GithubIcon className="size-3.5" />
              View GitHub
            </a>
          </Button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="grid size-9 place-items-center rounded-lg border border-white/10 bg-white/[0.04] md:hidden"
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </nav>

        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="border-t border-white/5 bg-[#070708] px-5 py-5 md:hidden"
          >
            <div className="flex flex-col gap-4">
              {[...navItems, "GitHub"].map((item) => (
                <a
                  key={item}
                  href={item === "GitHub" ? "https://github.com" : `#${item.toLowerCase().replaceAll(" ", "-")}`}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm text-white/65"
                >
                  {item}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </header>

      <section className="relative z-10 mx-auto flex min-h-[940px] max-w-7xl flex-col items-center px-5 pt-36 text-center sm:pt-44 lg:px-8">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.11 } } }}
          className="flex w-full flex-col items-center"
        >
          <motion.div variants={fadeUp} transition={{ duration: 0.6 }}>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/[0.07] px-3 py-1.5 text-[11px] font-medium tracking-wide text-blue-100 shadow-[0_0_28px_rgba(59,130,246,0.08)]">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-blue-400 opacity-70" />
                <span className="relative inline-flex size-1.5 rounded-full bg-blue-400" />
              </span>
              AI CODEBASE INTELLIGENCE PLATFORM
              <ChevronRight className="size-3 text-blue-300/70" />
            </div>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className="text-gradient max-w-5xl text-[clamp(3.2rem,7.3vw,6.6rem)] font-semibold leading-[0.93] tracking-[-0.065em]"
          >
            Understand any codebase in minutes, not days.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className="mt-7 max-w-2xl text-[15px] leading-7 text-white/48 sm:text-[17px]"
          >
            AI-powered code retrieval that combines semantic search, dependency
            graphs, and RAG to explain how large JavaScript and TypeScript
            systems actually work.
          </motion.p>

          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.7 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <Button asChild size="lg">
              <a href="https://github.com">
                <GithubIcon className="size-4" />
                View GitHub
                <ArrowRight className="size-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#demo">
                <CirclePlay className="size-4 text-white/65" />
                Watch Demo
              </a>
            </Button>
          </motion.div>

          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.8 }}
            className="relative mt-16 w-full max-w-5xl"
          >
            <div className="absolute -inset-8 -z-10 rounded-[40px] bg-gradient-to-r from-blue-600/10 via-violet-600/10 to-cyan-500/5 blur-3xl" />
            <div className="glass overflow-hidden rounded-2xl">
              <div className="flex h-11 items-center justify-between border-b border-white/[0.07] px-4">
                <div className="flex gap-1.5">
                  <span className="size-2.5 rounded-full bg-white/10" />
                  <span className="size-2.5 rounded-full bg-white/10" />
                  <span className="size-2.5 rounded-full bg-white/10" />
                </div>
                <div className="flex items-center gap-2 rounded-md border border-white/[0.06] bg-black/20 px-3 py-1 text-[10px] text-white/35">
                  <Search className="size-3" />
                  Ask your codebase anything
                </div>
                <div className="text-[9px] text-white/20">⌘ K</div>
              </div>

              <div className="grid min-h-[270px] text-left sm:grid-cols-[190px_1fr]">
                <div className="hidden border-r border-white/[0.07] bg-black/10 p-4 sm:block">
                  <div className="mb-4 text-[9px] font-medium uppercase tracking-[0.18em] text-white/25">
                    Explorer
                  </div>
                  {[
                    ["src", "text-blue-300"],
                    ["components", "text-violet-300"],
                    ["lib", "text-cyan-300"],
                    ["app", "text-amber-200"],
                  ].map(([name, color], i) => (
                    <div key={name} className="mb-2.5 flex items-center gap-2 text-[11px] text-white/40">
                      <ChevronRight className="size-3" />
                      <span className={`size-1.5 rounded-sm bg-current ${color}`} />
                      {name}
                      <span className="ml-auto text-white/15">{[48, 21, 16, 34][i]}</span>
                    </div>
                  ))}
                </div>

                <div className="relative overflow-hidden p-5 sm:p-7">
                  <div className="mb-5 flex items-start gap-3">
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-blue-400/20 bg-blue-500/10">
                      <Sparkles className="size-3.5 text-blue-300" />
                    </span>
                    <div>
                      <div className="text-[12px] font-medium text-white/85">
                        How does authentication flow through this app?
                      </div>
                      <div className="mt-1 text-[10px] text-white/25">
                        Searched 1,284 files • traced 17 dependencies
                      </div>
                    </div>
                  </div>

                  <div className="ml-0 border-l border-blue-400/15 pl-4 sm:ml-11">
                    <p className="max-w-2xl text-[11px] leading-5 text-white/46 sm:text-xs">
                      Authentication starts in{" "}
                      <code className="text-blue-300">middleware.ts</code>,
                      where the session token is validated. Protected routes
                      delegate to{" "}
                      <code className="text-violet-300">auth/session.ts</code>{" "}
                      before user context is passed into the application shell.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {["middleware.ts", "auth/session.ts", "app/layout.tsx"].map(
                        (file, i) => (
                          <span
                            key={file}
                            className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-1 text-[9px] text-white/40"
                          >
                            <FileCode2 className={`size-3 ${["text-blue-300", "text-violet-300", "text-cyan-300"][i]}`} />
                            {file}
                          </span>
                        )
                      )}
                    </div>
                    <div className="mt-5 flex items-center gap-4 text-[9px] text-white/22">
                      <span className="flex items-center gap-1"><Check className="size-3 text-emerald-400" /> Grounded answer</span>
                      <span>98% relevance</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      <section className="relative z-10 mx-auto max-w-7xl px-5 pb-28 lg:px-8">
        <div className="grid overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.025] sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="group relative flex min-h-36 flex-col justify-between border-white/[0.07] p-6 not-last:border-b sm:odd:border-r lg:not-last:border-r lg:not-last:border-b-0"
            >
              <metric.icon className="size-4 text-white/30 transition-colors group-hover:text-blue-300" />
              <div>
                <div className="text-xl font-semibold tracking-[-0.03em] text-white">
                  {metric.value}
                </div>
                <div className="mt-1 text-xs text-white/35">{metric.label}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="features" className="relative z-10 mx-auto max-w-7xl scroll-mt-24 px-5 py-28 lg:px-8">
        <div className="mb-14 max-w-3xl">
          <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-blue-300/70">
            Features
          </div>
          <h2 className="text-3xl font-semibold tracking-[-0.045em] sm:text-5xl">
            Everything needed to understand complex codebases.
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {features.map((feature, index) => (
            <motion.article
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: index * 0.1 }}
              className="glass group relative min-h-72 overflow-hidden rounded-2xl p-7 transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="absolute -right-20 -top-20 size-48 rounded-full bg-blue-500/[0.07] blur-3xl transition-colors group-hover:bg-violet-500/[0.1]" />
              <div className="relative mb-20 flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-xl border border-white/10 bg-white/[0.04] shadow-[inset_0_1px_rgba(255,255,255,0.08)]">
                  <feature.icon className="size-4 text-blue-200" />
                </span>
                <span className="font-mono text-[11px] text-white/20">0{index + 1}</span>
              </div>
              <div className="relative">
                <h3 className="text-lg font-semibold tracking-[-0.02em]">{feature.title}</h3>
                <p className="mt-3 max-w-lg text-sm leading-6 text-white/40">{feature.copy}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="relative z-10 scroll-mt-24 border-y border-white/[0.06] bg-white/[0.015]">
        <div className="mx-auto max-w-7xl px-5 py-28 lg:px-8">
          <div className="mb-16 max-w-3xl">
            <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-violet-300/70">
              How it works
            </div>
            <h2 className="text-3xl font-semibold tracking-[-0.045em] sm:text-5xl">
              From repository to intelligent answers.
            </h2>
          </div>

          <div className="grid gap-12 lg:grid-cols-[1fr_0.92fr] lg:items-start">
            <div>
              {[
                ["I.", "Connect Repository", "Upload or connect a JavaScript/TypeScript repository."],
                ["II.", "Index & Understand", "Parse files with Tree-sitter, generate embeddings, store vectors, and build a dependency graph."],
                ["III.", "Ask Questions", 'Ask questions like "How does authentication work?" and receive source-grounded answers with related files.'],
              ].map(([num, title, copy]) => (
                <motion.div
                  key={num}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="grid grid-cols-[52px_1fr] gap-4 border-b border-white/[0.07] py-8 first:pt-0"
                >
                  <span className="font-mono text-xs text-blue-300/55">{num}</span>
                  <div>
                    <h3 className="text-lg font-medium tracking-[-0.02em]">{title}</h3>
                    <p className="mt-2 max-w-lg text-sm leading-6 text-white/40">{copy}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass overflow-hidden rounded-2xl"
            >
              <div className="flex h-12 items-center justify-between border-b border-white/[0.07] px-4">
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-red-400/60" />
                  <span className="size-2 rounded-full bg-amber-300/60" />
                  <span className="size-2 rounded-full bg-emerald-400/60" />
                </div>
                <div className="flex items-center gap-2 font-mono text-[10px] text-white/30">
                  <FileCode2 className="size-3" />
                  query.ts
                </div>
                <span className="font-mono text-[9px] text-white/15">TypeScript</span>
              </div>
              <pre className="hide-scrollbar overflow-x-auto p-5 font-mono text-[12px] leading-7 sm:p-7 sm:text-[13px]">
                <code>
                  <span className="text-violet-300">const</span>{" "}
                  <span className="text-blue-200">answer</span>{" "}
                  <span className="text-white/45">=</span>{" "}
                  <span className="text-violet-300">await</span>{" "}
                  <span className="text-cyan-200">codeIntel</span>
                  <span className="text-white/45">.</span>
                  <span className="text-blue-300">ask</span>
                  <span className="text-white/45">({"{"}</span>
                  {"\n  "}<span className="text-white/70">question</span>
                  <span className="text-white/45">: </span>
                  <span className="text-emerald-300">&quot;How does authentication work?&quot;</span>
                  <span className="text-white/45">,</span>
                  {"\n  "}<span className="text-white/70">repoId</span>
                  <span className="text-white/45">: </span>
                  <span className="text-emerald-300">&quot;repo_8f21a&quot;</span>
                  <span className="text-white/45">,</span>
                  {"\n  "}<span className="text-white/70">includeDependencies</span>
                  <span className="text-white/45">: </span>
                  <span className="text-amber-200">true</span>
                  <span className="text-white/45">,</span>
                  {"\n"}<span className="text-white/45">{"});"}</span>
                  {"\n\n"}<span className="text-white/25">// Source-grounded answer + related files</span>
                  {"\n"}<span className="text-violet-300">console</span>
                  <span className="text-white/45">.</span>
                  <span className="text-blue-300">log</span>
                  <span className="text-white/45">(</span>
                  <span className="text-blue-200">answer</span>
                  <span className="text-white/45">);</span>
                </code>
              </pre>
              <div className="flex items-center gap-2 border-t border-white/[0.07] bg-black/20 px-5 py-3 font-mono text-[9px] text-emerald-300/60">
                <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.7)]" />
                Response grounded in 8 source files
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="architecture" className="relative z-10 mx-auto max-w-7xl scroll-mt-24 px-5 py-28 lg:px-8">
        <div className="glass overflow-hidden rounded-3xl p-6 sm:p-10">
          <div className="flex flex-col justify-between gap-8 border-b border-white/[0.07] pb-10 sm:flex-row sm:items-end">
            <div>
              <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-300/70">
                Architecture
              </div>
              <h2 className="max-w-xl text-3xl font-semibold tracking-[-0.045em] sm:text-5xl">
                Built like a production AI system.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-white/38">
              A modular retrieval pipeline designed for reliable indexing,
              grounded generation, and production-scale workloads.
            </p>
          </div>

          <div className="grid gap-3 py-10 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [Code2, "Next.js Frontend", "Interface"],
              [Braces, "NestJS / Node.js API", "Application layer"],
              [Workflow, "LangGraph Agent Layer", "Orchestration"],
              [Sparkles, "OpenAI Embeddings", "Semantic signal"],
              [Boxes, "Pinecone Vector DB", "Vector retrieval"],
              [Zap, "Redis Cache", "Fast state"],
              [FileCode2, "PostgreSQL Metadata Store", "Repository data"],
              [GitBranch, "Tree-sitter Dependency Graph", "Code structure"],
            ].map(([Icon, title, label], i) => {
              const I = Icon as typeof Code2;
              return (
                <div
                  className="group relative rounded-2xl border border-white/[0.08] bg-black/30 p-5 transition-colors hover:border-blue-400/20 hover:bg-blue-500/[0.04]"
                  key={title as string}
                >
                  <div className="mb-10 flex items-center justify-between">
                    <I className="size-5 text-blue-300" />
                    <span className="font-mono text-[9px] text-white/15">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="text-sm font-medium">{title as string}</div>
                  <div className="mt-1 text-xs text-white/30">{label as string}</div>
                  {i < 7 && (
                    <ChevronRight className="absolute -right-2.5 top-1/2 z-10 hidden size-4 -translate-y-1/2 text-white/15 lg:block" />
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-2 border-t border-white/[0.07] pt-8">
            {[
              "Tool calling",
              "Streaming responses",
              "Structured outputs",
              "Idempotent indexing",
              "Batched vector upserts",
              "Observability-ready design",
            ].map((concept) => (
              <span
                key={concept}
                className="rounded-full border border-white/[0.08] bg-white/[0.035] px-3 py-1.5 text-[11px] text-white/45"
              >
                {concept}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="demo" className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-5 py-28 lg:px-8">
        <div className="mb-14 max-w-3xl">
          <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-blue-300/70">
            Live retrieval demo
          </div>
          <h2 className="text-3xl font-semibold tracking-[-0.045em] sm:text-5xl">
            Ask questions your codebase can actually answer.
          </h2>
        </div>

        <div className="glass overflow-hidden rounded-3xl">
          <div className="flex h-14 items-center justify-between border-b border-white/[0.07] px-5">
            <div className="flex items-center gap-2 text-xs font-medium text-white/60">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative size-2 rounded-full bg-emerald-400" />
              </span>
              Code Intelligence AI
            </div>
            <span className="font-mono text-[9px] text-white/20">repository / commerce-app</span>
          </div>

          <div className="space-y-8 p-5 sm:p-9">
            <div className="ml-auto max-w-2xl rounded-2xl rounded-tr-sm border border-blue-400/15 bg-blue-500/[0.08] p-4 sm:p-5">
              <div className="mb-2 font-mono text-[9px] uppercase tracking-wider text-blue-300/60">You</div>
              <p className="text-sm leading-6 text-white/80">
                How does checkout create an order and trigger payment?
              </p>
            </div>

            <div className="max-w-4xl rounded-2xl rounded-tl-sm border border-white/[0.08] bg-white/[0.035] p-5 sm:p-6">
              <div className="mb-3 flex items-center gap-2 font-mono text-[9px] uppercase tracking-wider text-violet-300/70">
                <Sparkles className="size-3" />
                AI answer
              </div>
              <p className="text-sm leading-7 text-white/58">
                Checkout starts in <code className="text-blue-300">CheckoutPage.tsx</code>,
                calls <code className="text-violet-300">createOrder()</code>, then routes through{" "}
                <code className="text-cyan-300">OrderService.ts</code>,{" "}
                <code className="text-cyan-300">StripeService.ts</code>, and{" "}
                <code className="text-cyan-300">webhookHandler.ts</code>. The payment status is
                updated after Stripe webhook verification.
              </p>

              <div className="mt-6 border-t border-white/[0.07] pt-5">
                <div className="mb-3 text-[10px] font-medium uppercase tracking-[0.16em] text-white/25">
                  Related files
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    "CheckoutPage.tsx",
                    "order.controller.ts",
                    "order.service.ts",
                    "stripe.service.ts",
                    "webhook.handler.ts",
                  ].map((file) => (
                    <span
                      key={file}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-black/20 px-2.5 py-1.5 font-mono text-[10px] text-white/40"
                    >
                      <FileCode2 className="size-3 text-blue-300/70" />
                      {file}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 border-y border-white/[0.06] bg-white/[0.015]">
        <div className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
          <div className="mb-10">
            <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-300/70">
              Technology
            </div>
            <h2 className="text-3xl font-semibold tracking-[-0.045em] sm:text-5xl">
              Production-ready stack.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {[
              "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "NestJS",
              "OpenAI API", "Pinecone", "Redis", "PostgreSQL", "Tree-sitter",
              "LangGraph", "Docker", "GitHub Actions", "AWS",
            ].map((technology) => (
              <div
                key={technology}
                className="group flex items-center gap-2 rounded-xl border border-white/[0.08] bg-white/[0.035] px-4 py-3 text-sm text-white/55 transition-all hover:-translate-y-0.5 hover:border-blue-400/25 hover:text-white"
              >
                <span className="size-1.5 rounded-full bg-blue-400/60 shadow-[0_0_8px_rgba(96,165,250,0.5)]" />
                {technology}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="relative z-10 mx-auto max-w-5xl px-5 py-32 text-center">
        <div className="absolute left-1/2 top-1/2 -z-10 h-72 w-[520px] max-w-full -translate-x-1/2 -translate-y-1/2 bg-blue-600/10 blur-[110px]" />
        <div className="mx-auto mb-6 grid size-12 place-items-center rounded-2xl border border-blue-400/20 bg-blue-500/10">
          <Braces className="size-5 text-blue-200" />
        </div>
        <h2 className="text-4xl font-semibold tracking-[-0.05em] sm:text-6xl">
          Explore the implementation.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-white/40 sm:text-base">
          Review the architecture, see the product flow, or get in touch to discuss the engineering behind it.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Button asChild size="lg">
            <a href="https://github.com">
              <GithubIcon className="size-4" />
              View GitHub
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="#demo">
              <CirclePlay className="size-4" />
              Watch Demo
            </a>
          </Button>
          <Button asChild size="lg" variant="blue">
            <a href="mailto:manmeet.singh.dev@gmail.com">
              Contact Me
              <ArrowRight className="size-4" />
            </a>
          </Button>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/[0.06]">
        <div className="mx-auto flex max-w-7xl flex-col gap-7 px-5 py-9 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <div>
            <div className="text-sm font-semibold text-white">Manmeet Singh</div>
            <div className="mt-1 text-xs text-white/30">Software Developer</div>
          </div>
          <div className="flex items-center gap-6 text-xs text-white/40">
            <a href="https://github.com" className="transition-colors hover:text-white">GitHub</a>
            <a href="https://linkedin.com" className="transition-colors hover:text-white">LinkedIn</a>
            <a href="mailto:manmeet.singh.dev@gmail.com" className="transition-colors hover:text-white">Email</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
