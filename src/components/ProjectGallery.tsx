"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Box, Clock, CheckCircle, ArrowUpRight, Trash2, Loader2, Plus } from "lucide-react";

export type ProjectStatus = "In Progress" | "Ready for Review" | "Completed";

export interface Project {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  updatedAt: string;
  modelCount: number;
}

export function ProjectGallery() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("vinjo_projects");
    if (stored) {
      setProjects(JSON.parse(stored));
    }
    setIsLoading(false);
  }, []);

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();

    if (confirm("Are you sure you want to delete this project?")) {
      const updated = projects.filter(p => p.id !== id);
      setProjects(updated);
      localStorage.setItem("vinjo_projects", JSON.stringify(updated));
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 text-accent animate-spin" />
      </div>
    );
  }

  if (projects.length === 0) {
    return (
      <div className="text-center py-20 border-2 border-dashed border-border rounded-3xl bg-white/50 dark:bg-black/50">
        <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <Box className="w-8 h-8 text-accent" />
        </div>
        <h3 className="text-2xl font-bold mb-2">No projects yet</h3>
        <p className="text-muted mb-8 max-w-sm mx-auto">Start by creating your first AI-generated CAD project. Describe what you want to build and Vinjo will do the rest.</p>
        <Link
          href="/projects/new"
          className="inline-flex items-center gap-2 bg-black dark:bg-white text-white dark:text-black px-8 py-4 rounded-xl font-bold hover:opacity-90 transition-all shadow-lg"
        >
          <Plus className="w-5 h-5" />
          Create Your First Project
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project) => (
        <div key={project.id} className="relative group">
          <Link
            href={`/projects/${project.id}`}
            className="block p-6 bg-white dark:bg-zinc-900 border border-border rounded-2xl hover:shadow-xl hover:border-accent/50 transition-all h-full"
          >
            <div className="flex justify-between items-start mb-6">
              <div className={`p-3 rounded-xl ${
                project.status === "Ready for Review" ? "bg-accent/10 text-accent" :
                project.status === "Completed" ? "bg-green-500/10 text-green-500" :
                "bg-muted/10 text-muted"
              }`}>
                <Box className="w-6 h-6" />
              </div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-muted/50 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {project.updatedAt}
              </div>
            </div>

            <h3 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors flex items-center justify-between">
              {project.name}
              <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-all" />
            </h3>
            <p className="text-muted text-sm mb-6 line-clamp-2">{project.description}</p>

            <div className="flex items-center justify-between mt-auto pt-6 border-t border-border">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[...Array(Math.min(project.modelCount, 3))].map((_, i) => (
                    <div key={i} className="w-6 h-6 rounded-full border-2 border-white dark:border-black bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center overflow-hidden">
                      <Box className="w-3 h-3 text-muted" />
                    </div>
                  ))}
                </div>
                <span className="text-xs text-muted font-medium">{project.modelCount} parts</span>
              </div>

              <div className="flex items-center gap-1.5">
                {project.status === "Completed" && <CheckCircle className="w-4 h-4 text-green-500" />}
                <span className={`text-xs font-bold px-2 py-1 rounded-md ${
                  project.status === "Ready for Review" ? "bg-accent/10 text-accent" :
                  project.status === "Completed" ? "bg-green-500/10 text-green-500" :
                  "bg-muted/10 text-muted"
                }`}>
                  {project.status}
                </span>
              </div>
            </div>
          </Link>

          <button
            onClick={(e) => handleDelete(e, project.id)}
            className="absolute top-4 right-12 p-2 text-muted hover:text-red-500 hover:bg-red-500/10 rounded-lg opacity-0 group-hover:opacity-100 transition-all"
            title="Delete Project"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
