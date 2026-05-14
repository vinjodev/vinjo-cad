"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Box, Code, Layers, Save, Play, ChevronRight, Loader2 } from "lucide-react";
import ThreeViewer from "@/components/ThreeViewer";
import CodeEditor from "@/components/CodeEditor";

export default function ProjectPage() {
  const { id } = useParams();
  const router = useRouter();
  const [activeMode, setActiveMode] = useState<"preview" | "editor" | "assembly">("preview");
  const [selectedPartIndex, setSelectedPartIndex] = useState(0);
  const [project, setProject] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("vinjo_projects");
    if (stored) {
      const projects = JSON.parse(stored);
      const found = projects.find((p: any) => p.id === id);
      if (found) {
        setProject(found);
      } else {
        // Fallback to mock if not found in local storage
        if (id === "proj_1") {
           setProject({
            name: "Desk Organizer",
            parts: [
              { id: "p1", name: "Main Base", code: "// Mock code" },
              { id: "p2", name: "Phone Stand", code: "// Mock code" },
              { id: "p3", name: "Pen Holder", code: "// Mock code" },
            ]
          });
        }
      }
    }
    setIsLoading(false);
  }, [id]);

  const handleCodeChange = (newCode: string) => {
    if (!project) return;
    const updatedParts = [...project.parts];
    updatedParts[selectedPartIndex].code = newCode;
    const updatedProject = { ...project, parts: updatedParts };
    setProject(updatedProject);

    // Save back to local storage
    const stored = localStorage.getItem("vinjo_projects");
    if (stored) {
      const projects = JSON.parse(stored);
      const updatedProjects = projects.map((p: any) => p.id === id ? updatedProject : p);
      localStorage.setItem("vinjo_projects", JSON.stringify(updatedProjects));
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader2 className="w-8 h-8 text-accent animate-spin" />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center h-screen gap-4">
        <h2 className="text-2xl font-bold">Project not found</h2>
        <Link href="/dashboard" className="text-accent hover:underline">Return to Dashboard</Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-card">
      <header className="h-16 border-b border-border bg-white dark:bg-black px-6 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/dashboard" className="text-muted hover:text-foreground transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-bold">{project.name}</h1>
            <ChevronRight className="w-4 h-4 text-muted" />
            <span className="text-sm font-medium text-muted">{project.parts[selectedPartIndex]?.name}</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium border border-border rounded-lg hover:bg-card transition-all">
            <Save className="w-4 h-4" />
            Save Changes
          </button>
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-black dark:bg-white text-white dark:text-black rounded-lg hover:opacity-90 transition-all">
            <Play className="w-4 h-4" />
            Export STL
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        <aside className="w-72 border-r border-border bg-white dark:bg-black p-4 flex flex-col gap-4 overflow-y-auto">
          <div className="space-y-1">
            <p className="px-3 text-[10px] font-bold uppercase tracking-widest text-muted mb-2">Project Assembly</p>
            <button
              onClick={() => setActiveMode("assembly")}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${
                activeMode === "assembly" ? "bg-accent/10 text-accent" : "hover:bg-card text-muted hover:text-foreground"
              }`}
            >
              <Layers className="w-5 h-5" />
              <span className="text-sm font-bold">Full Assembly</span>
            </button>
          </div>

          <div className="space-y-1">
            <p className="px-3 text-[10px] font-bold uppercase tracking-widest text-muted mb-2">Generated Parts</p>
            {project.parts.map((part: any, index: number) => (
              <button
                key={part.id}
                onClick={() => {
                  setSelectedPartIndex(index);
                  if (activeMode === "assembly") setActiveMode("preview");
                }}
                className={`w-full flex items-center justify-between px-3 py-3 rounded-xl transition-all ${
                  selectedPartIndex === index && activeMode !== "assembly" ? "bg-white dark:bg-zinc-900 border border-border shadow-sm" : "text-muted hover:text-foreground"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Box className={`w-4 h-4 ${selectedPartIndex === index && activeMode !== "assembly" ? "text-accent" : ""}`} />
                  <span className="text-sm font-medium">{part.name}</span>
                </div>
                {selectedPartIndex === index && activeMode !== "assembly" && <div className="w-1.5 h-1.5 rounded-full bg-accent"></div>}
              </button>
            ))}
          </div>
        </aside>

        <main className="flex-1 flex flex-col p-6 gap-6 relative">
          <div className="flex justify-center">
            <div className="flex p-1 bg-white dark:bg-zinc-900 rounded-xl border border-border shadow-sm">
              <button
                onClick={() => setActiveMode("preview")}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeMode === "preview" ? "bg-black dark:bg-white text-white dark:text-black shadow-md" : "text-muted hover:text-foreground"
                }`}
              >
                <Box className="w-3.5 h-3.5" />
                Preview
              </button>
              <button
                onClick={() => setActiveMode("editor")}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeMode === "editor" ? "bg-black dark:bg-white text-white dark:text-black shadow-md" : "text-muted hover:text-foreground"
                }`}
              >
                <Code className="w-3.5 h-3.5" />
                Code Editor
              </button>
            </div>
          </div>

          <div className="flex-1 flex gap-6 min-h-0">
            <div className={`flex-1 transition-all duration-500 ${activeMode === "editor" ? "flex-[0.4]" : "flex-1"}`}>
              <ThreeViewer
                assembly={activeMode === "assembly"}
                partsCount={project.parts.length}
              />
            </div>

            {activeMode === "editor" && (
              <div className="flex-1 animate-in slide-in-from-right duration-500">
                <CodeEditor
                  code={project.parts[selectedPartIndex]?.code || ""}
                  onSave={handleCodeChange}
                />
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
