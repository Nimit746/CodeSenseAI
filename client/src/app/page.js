import Hero from "@/components/Hero";
import { MdTerminal } from "react-icons/md";
import { CircleCheck, ArrowRight } from "lucide-react";
import Image from "next/image";
import Terminal from "@/components/Terminal";
import StepCard from "@/components/StepCard";

export default function Home() {
  const steps = [
    {
      number: 1,
      title: "Connect GitHub",
      description: "Authorize the Obsidian App to your organization with granular repo permissions.",
    },
    {
      number: 2,
      title: "Select Repositories",
      description: "Choose which high-priority repos need deep & architectural analysis.",
    },
    {
      number: 3,
      title: "Open a PR",
      description: "Watch Obsidian post its first review in seconds. Your engineering teams can now focus on strategy.",
    },
  ];

  return (
    <main className="min-h-screen bg-linear-to-tr from-[#050816] to-[#14131a] text-white">
      <Hero />

      {/* Features Grid */}
      <section className="grid grid-cols-9 grid-rows-3 gap-4 px-10 py-40">
        <div className="col-span-6 row-span-2 bg-[#19191f] min-h-100 rounded-3xl p-10 relative">
          <div className="absolute left-10 top-10 w-3/5 h-1/3 z-10">
            <h1 className="text-4xl font-bold">
              Deep AI Semantic Analysis
            </h1>
            <p className="text-xl mt-4 w-[80%] text-gray-400">
              Unlike basic linters, CodeSenseAI understands the architectural intent of your code. It tracks variable liofecycle across files and identifies complex logic flaws before they hit production.
            </p>
          </div>
          <Image
            className="absolute bottom-0 right-0 w-3/4 h-3/4 rounded-br-3xl object-cover brightness-45"
            src="/second.png"
            alt="Hero Image"
            width={400}
            height={400}
          />
        </div>
        <div className="row-span-2 col-span-3 bg-[#19191f] min-h-100 rounded-3xl p-10 flex flex-col gap-6">
          <div className="bg-[#272432] p-2 rounded-md inline-1/8">
            <MdTerminal size={30} className="text-[#957fcb]" />
          </div>
          <div className="">
            <h1 className="text-2xl font-bold">Zero Configuration</h1>
            <p className="text-xl mt-4 w-[80%] text-gray-400">Point it at your repo. CodeSenseAI automatically detects your stack, linting rules, and architectural patterns.</p>
          </div>
        </div>
        <div className="row-span-1 col-span-3 bg-[#1f1f26] min-h-70 rounded-3xl p-10 flex flex-col justify-start items-start">
          <h1 className="text-2xl font-bold">Github Integration</h1>
          <p className="text-md mt-4 w-[80%] text-gray-400">Seamless pull requests comments. CodeSenseAI acts as an tireless senior engineer in every PR, keeping your main branch pristine.</p>
        </div>
        <div className="row-span-1 col-span-6 bg-[#000000] min-h-70 rounded-3xl px-10 py-5 flex gap-5">
          <div className="w-1/2 h-full">
            <h1 className="text-4xl font-bold">Code Architecture Mapping</h1>
            <p className="text-lg mt-4 w-[80%] text-gray-400">
              Visualize how changes impact the wider system. CodeSenseAI maps dependencies in real-time, warning you of accidental coupling.
            </p>
          </div>
          <div className="w-1/2 h-full flex items-center justify-center">
            <div className="max-w-[50vw] max-h-[50vh] h-50 w-50 grid grid-cols-3 grid-rows-3 gap-2">
              <div className="col-span-1 row-span-1 bg-[#252033] rounded-md outline outline-offset outline-[#554976]"></div>
              <div className="col-span-1 row-span-1 bg-[#252033] rounded-md outline outline-offset outline-[#554976]"></div>
              <div className="col-span-1 row-span-1 bg-[#705f99] rounded-md outline outline-offset outline-[#554976]"></div>
              <div className="col-span-1 row-span-1 bg-[#252033] rounded-md outline outline-offset outline-[#554976]"></div>
              <div className="col-span-1 row-span-1 bg-[#252033] rounded-md outline outline-offset outline-[#554976]"></div>
              <div className="col-span-1 row-span-1 bg-[#252033] rounded-md outline outline-offset outline-[#554976]"></div>
              <div className="col-span-1 row-span-1 bg-[#252033] rounded-md outline outline-offset outline-[#554976]"></div>
              <div className="col-span-1 row-span-1 bg-[#252033] rounded-md outline outline-offset outline-[#554976]"></div>
              <div className="col-span-1 row-span-1 bg-[#252033] rounded-md outline outline-offset outline-[#554976]"></div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#131319] px-10 flex items-center justify-around gap-20 py-20">
        <div className="w-[45vw] flex flex-col items-start justify-center gap-10">
          <h1 className="text-5xl font-bold">Real-time Review Intelligence</h1>
          <p className="text-xl w-[80%] text-gray-400">
            Stop arguing over syntax. CodeSenseAI focuses on logic, security, and performance. See it in action with our live analysis engine.
          </p>
          <div className="flex items-start justify-center gap-5">
            <CircleCheck className="bg-[#957fcb] rounded-full text-black"/>
            <div className="flex flex-col gap-2 items-start justify-center">
              <h1 className="text-2xl">Security Vulnerability Detection</h1>
              <p className="text-gray-400">Flags SQL injection, XSS, and insecure dependencies instantly.</p>
            </div>
              </div>
          <div className="flex items-start justify-center gap-5">
            <CircleCheck className="bg-[#957fcb] rounded-full text-black"/>
            <div className="flex flex-col gap-2 items-start justify-center">
              <h1 className="text-2xl">Performance Bottleneck Analysis</h1>
              <p className="text-gray-400">Detects O(n^2) operations and inefficient database queries.</p>
            </div>
          </div>
        </div>
        <div className="w-full md:w-[50vw] flex justify-center">
          <Terminal />
        </div>
      </section>

      {/* Onboarding Section */}
      <section className="py-40 px-10 flex flex-col items-center">
        <div className="text-center mb-20 max-w-3xl">
          <h2 className="text-5xl font-bold mb-6 italic">Get Running in 60s</h2>
          <p className="text-xl text-gray-400 leading-relaxed">
            Obsidian was built to get out of your way and into your workflow.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-7xl">
          {steps.map((step) => (
            <StepCard key={step.number} {...step} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-10 py-40">
        <div className="bg-linear-to-b from-[#1a1a24] to-[#050816] rounded-[3rem] p-20 text-center border border-gray-800 relative overflow-hidden">
          {/* Subtle Background Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#a78bf9]/5 blur-[120px] rounded-full pointer-events-none"></div>
          
          <h2 className="text-6xl font-bold mb-8 relative z-10 leading-tight">
            Ready for the <span className="text-[#a78bf9]">Obsidian</span> standard?
          </h2>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto relative z-10 leading-relaxed">
            Join over 500 engineering teams automating their quality control without sacrificing velocity.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 relative z-10">
            <button className="bg-[#a78bf9] text-black px-10 py-5 rounded-full font-bold text-xl hover:bg-[#957fcb] hover:scale-105 transition-all shadow-[0_10px_30px_rgba(167,139,249,0.3)]">
              Get Started Free
            </button>
            <button className="flex items-center gap-3 text-white text-xl font-semibold hover:text-[#a78bf9] group transition-colors px-10 py-5 border border-gray-700 rounded-full hover:border-[#a78bf9]/50">
              Talk to Sales <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
