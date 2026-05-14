"use client";

import Link from "next/link";
import { Box, Clock, CheckCircle, ArrowUpRight } from "lucide-react";

export type ProjectStatus = "In Progress" | "Ready for Review" | "Completed";

export interface Project {
  id: string;
  name: string;
  description: string;
  status: ProjectStatus;
  updatedAt: string;
  modelCount: number;
}

const mockProjects: Project[] = [
  {
    id: "proj_1",
    name: "Desk Organizer",
    description: "Three slots and a phone stand assembly.",
    status: "Ready for Review",
    updatedAt: "2 hours ago",
    modelCount: 4,
  },
  {
    id: "proj_2",
    name: "Mechanical Keyboard Case",
    description: "65% layout case with adjustable tilt.",
    status: "In Progress",
    updatedAt: "5 hours ago",
    modelCount: 2,
  },
  {
    id: "proj_3",
    name: "Water Pump Housing",
    description: "Industrial pump components with assembly check.",
    status: "Completed",
    updatedAt: "1 day ago",
    modelCount: 8,
  },
];

export function ProjectGallery() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {mockProjects.map((project) => (
        <Link
          key={project.id}
          href={`/projects/${project.id}`}
          className="group block p-6 bg-white dark:bg-zinc-900 border border-border rounded-2xl hover:shadow-xl hover:border-accent/50 transition-all"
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
      ))}
    </div>
  );
}
