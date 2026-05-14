"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Box, Code, Layers, Save, Play, ChevronRight, FileCode } from "lucide-react";
import { ThreeViewer } from "@/components/ThreeViewer";
import { CodeEditor } from "@/components/CodeEditor";
import { generateSCAD } from "@/lib/vinjo-engine";

export default function ProjectPage() {
  const { id } = useParams();
  const [activeMode, setActiveMode] = useState<"preview" | "editor" | "assembly">("preview");
  const [selectedPartIndex, setSelectedPartIndex] = useState(0);

  // Mock project data
  const project = {
    name: "Desk Organizer",
    parts: [
      { id: "p1", name: "Main Base", code: generateSCAD("Main Base") },
      { id: "p2", name: "Phone Stand", code: generateSCAD("Phone Stand") },
      { id: "p3", name: "Pen Holder", code: generateSCAD("Pen Holder") },
    ]
  };

  const [parts, setParts] = useState(project.parts);

  const handleCodeChange = (newCode: string) => {
    const updatedParts = [...parts];
    updatedParts[selectedPartIndex].code = newCode;
    setParts(updatedParts);
  };

  return (
    <div className="flex flex-col h-screen bg-card">
      {/* Header */}
      <header className="h-16 border-b border-border bg-white dark:bg-black px-6 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/dashboard" className="text-muted hover:text-foreground transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-bold">{project.name}</h1>
            <ChevronRight className="w-4 h-4 text-muted" />
            <span className="text-sm font-medium text-muted">{parts[selectedPartIndex].name}</span>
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
        {/* Sidebar - Parts List */}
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
            {parts.map((part, index) => (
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

        {/* Main Workspace */}
        <main className="flex-1 flex flex-col p-6 gap-6 relative">
          {/* Mode Switcher */}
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
            {/* 3D Viewport - Always visible or primary in preview */}
            <div className={`flex-1 transition-all duration-500 ${activeMode === "editor" ? "flex-[0.4]" : "flex-1"}`}>
              <ThreeViewer
                assembly={activeMode === "assembly"}
                partsCount={parts.length}
              />
            </div>

            {/* Code Editor - Visible in editor mode or side-by-side */}
            {activeMode === "editor" && (
              <div className="flex-1 animate-in slide-in-from-right duration-500">
                <CodeEditor
                  code={parts[selectedPartIndex].code}
                  onChange={handleCodeChange}
                />
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
