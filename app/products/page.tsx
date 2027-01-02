"use client";

import { useState, useEffect } from "react";

interface Project {
  id: number;
  name: string;
  description: string;
  url: string | null;
  githubUrl: string;
  category: string;
  status: string;
  image: string;
  features: string[];
}

interface ProjectsData {
  projects: Project[];
}

interface ModalState {
  isOpen: boolean;
  project: Project | null;
}

type Category = "all" | "Frontend" | "Backend";

export default function ProductsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category>("all");
  const [modalState, setModalState] = useState<ModalState>({
    isOpen: false,
    project: null,
  });

  // Fetch projects from JSON file
  useEffect(() => {
    fetch("/products.json")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to load projects");
        }
        return res.json() as Promise<ProjectsData>;
      })
      .then((data) => {
        setProjects(data.projects);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Filter projects by selected category
  const filteredProjects = projects.filter((project) => {
    if (selectedCategory === "all") {
      return true;
    }
    return project.category === selectedCategory;
  });

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && modalState.isOpen) {
        closeModal();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalState.isOpen]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (modalState.isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [modalState.isOpen]);

  const openProjectModal = (project: Project) => {
    setModalState({ isOpen: true, project });
  };

  const closeModal = () => {
    setModalState({ isOpen: false, project: null });
  };

  const renderCategoryButton = (
    category: Category,
    label: string
  ) => {
    const isSelected = selectedCategory === category;
    return (
      <button
        key={category}
        onClick={() => setSelectedCategory(category)}
        className={`px-4 py-2 font-medium rounded-lg transition-colors ${
          isSelected
            ? "bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white"
            : "bg-white hover:bg-zinc-100 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 border border-zinc-300 dark:border-zinc-600"
        }`}
      >
        {label}
      </button>
    );
  };

  if (loading) {
    return (
      <div className="flex flex-col flex-1 min-h-screen bg-zinc-50 font-sans dark:bg-black">
        <main className="flex flex-1 w-full max-w-4xl flex-col mx-auto px-4 py-16">
          <div className="text-center">
            <p className="text-zinc-600 dark:text-zinc-400">Loading projects...</p>
          </div>
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col flex-1 min-h-screen bg-zinc-50 font-sans dark:bg-black">
        <main className="flex flex-1 w-full max-w-4xl flex-col mx-auto px-4 py-16">
          <div className="text-center">
            <p className="text-red-600 dark:text-red-400">Error: {error}</p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col flex-1 min-h-screen bg-zinc-50 font-sans dark:bg-black">
      {/* Navigation Menu */}
      <nav className="bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo - clickable to go home */}
            <a
              href="/"
              className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
              aria-label="Go to home page"
            >
              <img
                src="/images/diyoga_temp_logo.png"
                alt="Diyoga, LLC Development"
                className="h-10 w-10 dark:invert"
              />
              <span className="font-semibold text-zinc-900 dark:text-white">
                Diyoga, LLC
              </span>
            </a>

            {/* Navigation Links */}
            <div className="flex items-center space-x-6">
              <a
                href="/modal"
                className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors"
              >
                About & Contact
              </a>
              <a
                href="/products"
                className="text-sm font-medium text-blue-600 dark:text-blue-400"
              >
                My Projects
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Projects Grid */}
      <main className="flex flex-1 w-full max-w-6xl flex-col mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 text-zinc-900 dark:text-white">
            My Projects
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            A showcase of my software development work and open source
            projects.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {renderCategoryButton("all", "All Projects")}
          {renderCategoryButton("Frontend", "Frontend")}
          {renderCategoryButton("Backend", "Backend")}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white dark:bg-zinc-900 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer flex flex-col"
                onClick={() => openProjectModal(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openProjectModal(project);
                  }
                }}
                aria-label={`View details for ${project.name}`}
              >
                {/* Project Image Placeholder */}
                <div className="h-40 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 flex items-center justify-center">
                  {project.category === "Frontend" ? (
                    <span className="text-5xl">⚛️</span>
                  ) : (
                    <span className="text-5xl">☕</span>
                  )}
                </div>

                {/* Project Info */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-blue-600 dark:text-blue-400 uppercase tracking-wide">
                      {project.category}
                    </span>
                    <span
                      className={`text-xs font-medium px-2 py-1 rounded-full ${
                        project.status === "Deployed"
                          ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                          : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400"
                      }`}
                    >
                      {project.status === "Deployed" ? "✓ Deployed" : "In Dev"}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-zinc-900 dark:text-white">
                    {project.name}
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-400 mt-2 text-sm flex-1">
                    {project.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <a
                      href={project.url || "#"}
                      target={project.url ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
                      onClick={(e) => {
                        if (!project.url) e.preventDefault();
                      }}
                    >
                      {project.url ? "Visit Site →" : "View on GitHub →"}
                    </a>
                    <button
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-medium rounded-lg transition-colors"
                      onClick={(e) => {
                        e.stopPropagation();
                        openProjectModal(project);
                      }}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-zinc-600 dark:text-zinc-400 text-lg">
                No projects found in this category.
              </p>
            </div>
          )}
        </div>

        {/* Results count */}
        {filteredProjects.length > 0 && (
          <p className="text-center text-zinc-600 dark:text-zinc-400 mt-8">
            Showing {filteredProjects.length}{" "}
            {filteredProjects.length === 1 ? "project" : "projects"}
          </p>
        )}
      </main>

      {/* Project Modal */}
      {modalState.isOpen && modalState.project && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50 z-40 transition-opacity"
            onClick={closeModal}
            aria-hidden="true"
          />

          {/* Modal */}
          <div
            className="fixed inset-0 flex items-center justify-center z-50 p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <div
              className="bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl w-full max-w-lg transform transition-all"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="relative">
                <div className="h-32 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 flex items-center justify-center">
                  {modalState.project.category === "Frontend" ? (
                    <span className="text-6xl">⚛️</span>
                  ) : (
                    <span className="text-6xl">☕</span>
                  )}
                </div>
                <button
                  onClick={closeModal}
                  className="absolute top-4 right-4 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800"
                  aria-label="Close modal"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-medium text-blue-600 dark:text-blue-400 uppercase tracking-wide">
                    {modalState.project.category}
                  </span>
                  <span
                    className={`text-xs font-medium px-2 py-1 rounded-full ${
                      modalState.project.status === "Deployed"
                        ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                        : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400"
                    }`}
                  >
                    {modalState.project.status === "Deployed"
                      ? "✓ Deployed"
                      : "In Development"}
                  </span>
                </div>
                <h2
                  id="modal-title"
                  className="text-2xl font-bold mt-1 text-zinc-900 dark:text-white"
                >
                  {modalState.project.name}
                </h2>
                <p className="text-zinc-600 dark:text-zinc-400 mt-4">
                  {modalState.project.description}
                </p>

                <div className="mt-6">
                  <h3 className="text-sm font-semibold text-zinc-900 dark:text-white mb-3">
                    Features
                  </h3>
                  <ul className="space-y-2">
                    {modalState.project.features.map((feature, index) => (
                      <li
                        key={index}
                        className="flex items-start text-zinc-600 dark:text-zinc-400"
                      >
                        <svg
                          className="w-5 h-5 text-green-600 dark:text-green-400 mr-2 flex-shrink-0 mt-0.5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex gap-4">
                  {modalState.project.url ? (
                    <a
                      href={modalState.project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-semibold rounded-lg transition-colors text-center"
                    >
                      Visit Site
                    </a>
                  ) : (
                    <button
                      disabled
                      className="flex-1 px-6 py-3 bg-blue-300 dark:bg-blue-700 text-white font-semibold rounded-lg transition-colors text-center cursor-not-allowed"
                    >
                      Coming Soon
                    </button>
                  )}
                  <a
                    href={modalState.project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-zinc-200 hover:bg-zinc-300 dark:bg-zinc-700 dark:hover:bg-zinc-600 text-zinc-900 dark:text-white font-semibold rounded-lg transition-colors flex items-center justify-center"
                  >
                    <svg
                      className="w-5 h-5 mr-2"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.523.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.986-.399 3.003-.404 1.019.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.699.242 2.871.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
