"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Plus, LayoutGrid, Search, Settings, LogOut, User, Loader2 } from "lucide-react";
import { ProjectGallery } from "@/components/ProjectGallery";
import { useAuth } from "@/lib/auth-context";

export default function DashboardPage() {
  const { user, signOut, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/auth/signin");
    }
  }, [user, isLoading, router]);

  if (isLoading || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-8 h-8 text-accent animate-spin" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-card">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border bg-white dark:bg-black hidden lg:flex flex-col">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-10">
            <div className="w-8 h-8 bg-black dark:bg-white rounded-lg flex items-center justify-center">
              <span className="text-white dark:text-black font-bold text-xl">V</span>
            </div>
            <span className="text-xl font-semibold tracking-tight">Vinjo</span>
          </div>

          <nav className="space-y-1">
            <a href="#" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg bg-accent/10 text-accent">
              <LayoutGrid className="w-4 h-4" />
              Projects
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg text-muted hover:bg-card hover:text-foreground transition-all">
              <Search className="w-4 h-4" />
              Explore
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg text-muted hover:bg-card hover:text-foreground transition-all">
              <Settings className="w-4 h-4" />
              Settings
            </a>
          </nav>
        </div>

        <div className="mt-auto p-6 border-t border-border">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center overflow-hidden border border-border">
              {user?.image ? (
                <img src={user.image} alt={user.name} className="w-full h-full object-cover" />
              ) : (
                <User className="w-5 h-5 text-muted" />
              )}
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold">{user?.name || "User"}</span>
              <span className="text-[10px] text-muted truncate max-w-[120px]">{user?.email}</span>
            </div>
          </div>
          <button
            onClick={signOut}
            className="flex items-center gap-3 px-3 py-2 w-full text-sm font-medium rounded-lg text-red-500 hover:bg-red-500/10 transition-all"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          <header className="flex justify-between items-end mb-12">
            <div>
              <h1 className="text-4xl font-bold tracking-tight mb-2">My Projects</h1>
              <p className="text-muted">Manage and review your AI-generated CAD assemblies.</p>
            </div>
            <Link
              href="/projects/new"
              className="bg-black dark:bg-white text-white dark:text-black px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:opacity-90 transition-all shadow-lg hover:shadow-accent/20"
            >
              <Plus className="w-5 h-5" />
              Create New Project
            </Link>
          </header>

          <ProjectGallery />
        </div>
      </main>
    </div>
  );
}
