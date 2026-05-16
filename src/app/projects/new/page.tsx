"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Send, Sparkles, Box, CheckCircle2, Loader2, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { analyzePrompt, generateSCAD, ModelPart } from "@/lib/vinjo-engine";
import { useAuth } from "@/lib/auth-context";

export default function NewProjectPage() {
  const { user, isLoading: authLoading } = useAuth();
  const [prompt, setPrompt] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentPartIndex, setCurrentPartIndex] = useState(-1);
  const [parts, setParts] = useState<ModelPart[]>([]);
  const [projectName, setProjectName] = useState("");
  const router = useRouter();

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/auth/signin");
    }
  }, [user, authLoading, router]);

  const handleCreate = async () => {
    if (!prompt.trim()) return;

    setIsProcessing(true);
    const { name, parts: partNames } = await analyzePrompt(prompt);
    setProjectName(name);

    const initialParts: ModelPart[] = partNames.map((p, i) => ({
      id: `part_${i}`,
      name: p,
      code: "",
      status: "Pending",
    }));

    setParts(initialParts);
    setCurrentPartIndex(0);
  };

  useEffect(() => {
    if (currentPartIndex >= 0 && currentPartIndex < parts.length) {
      const generateNextPart = async () => {
        const newParts = [...parts];
        newParts[currentPartIndex].status = "Generating";
        setParts(newParts);

        const code = await generateSCAD(newParts[currentPartIndex].name, prompt);

        newParts[currentPartIndex].status = "Ready";
        newParts[currentPartIndex].code = code;
        setParts(newParts);

        if (currentPartIndex + 1 < parts.length) {
          setCurrentPartIndex(currentPartIndex + 1);
        } else {
          const newProject = {
            id: `proj_${Date.now()}`,
            name: projectName,
            description: prompt,
            status: "Ready for Review",
            updatedAt: "Just now",
            modelCount: parts.length,
            parts: newParts
          };

          const existingProjects = JSON.parse(localStorage.getItem("vinjo_projects") || "[]");
          localStorage.setItem("vinjo_projects", JSON.stringify([newProject, ...existingProjects]));

          setTimeout(() => {
            router.push(`/projects/${newProject.id}`);
          }, 1500);
        }
      };

      generateNextPart();
    }
  }, [currentPartIndex]);

  if (authLoading || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-8 h-8 text-accent animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-card flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        <Link href="/dashboard" className="inline-flex items-center gap-2 text-muted hover:text-foreground mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>

        {!isProcessing ? (
          <div className="bg-white dark:bg-black p-10 rounded-3xl border border-border shadow-2xl">
            <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-6">
              <Sparkles className="w-6 h-6 text-accent" />
            </div>
            <h1 className="text-3xl font-bold mb-2 tracking-tight">What are we building today?</h1>
            <p className="text-muted mb-8">Describe your project in detail. Vinjo will analyze the requirements and generate the necessary components.</p>

            <div className="relative">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g. Create a desk organizer with three slots and a phone stand..."
                className="w-full h-40 p-6 bg-card border border-border rounded-2xl resize-none focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
              />
              <button
                onClick={handleCreate}
                disabled={!prompt.trim()}
                className="absolute bottom-4 right-4 bg-black dark:bg-white text-white dark:text-black px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:opacity-90 disabled:opacity-50 transition-all shadow-lg"
              >
                Generate
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white dark:bg-black p-10 rounded-3xl border border-border shadow-2xl">
            <h2 className="text-2xl font-bold mb-2 flex items-center gap-3">
              <Loader2 className="w-6 h-6 text-accent animate-spin" />
              Vinjo Orchestrating Assembly...
            </h2>
            <p className="text-muted mb-8 text-sm">{projectName}</p>

            <div className="space-y-4">
              {parts.map((part, index) => (
                <div
                  key={part.id}
                  className={`p-4 rounded-xl border flex items-center justify-between transition-all duration-500 ${
                    part.status === "Ready" ? "bg-green-500/5 border-green-500/20" :
                    part.status === "Generating" ? "bg-accent/5 border-accent/20 scale-[1.02]" :
                    "bg-card border-border opacity-50"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      part.status === "Ready" ? "bg-green-500/20 text-green-500" :
                      part.status === "Generating" ? "bg-accent/20 text-accent" :
                      "bg-muted/20 text-muted"
                    }`}>
                      <Box className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm">{part.name}</h4>
                      <p className="text-[10px] text-muted uppercase tracking-wider font-bold">
                        {part.status === "Generating" ? "Analyzing Geometry..." : part.status}
                      </p>
                    </div>
                  </div>

                  {part.status === "Ready" && <CheckCircle2 className="w-5 h-5 text-green-500" />}
                  {part.status === "Generating" && <Loader2 className="w-5 h-5 text-accent animate-spin" />}
                </div>
              ))}
            </div>

            <div className="mt-10 p-4 bg-accent/5 border border-accent/10 rounded-xl">
              <p className="text-xs text-accent font-medium text-center">
                Generating Model {currentPartIndex + 1} of {parts.length}...
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
