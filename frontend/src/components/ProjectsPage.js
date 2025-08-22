import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ExternalLink, Github, FileText, Filter } from "lucide-react";
import { apiService } from "../services/api.js";

const ProjectsPage = () => {
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [allTags, setAllTags] = useState([]);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        const projectsData = await apiService.getProjects();
        setProjects(projectsData);
        
        // Extract unique tags
        const tags = [...new Set(projectsData.flatMap(project => project.tags))];
        setAllTags(tags);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching projects:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  useEffect(() => {
    const fetchFilteredProjects = async () => {
      try {
        setLoading(true);
        const projectsData = await apiService.getProjects(selectedFilter);
        setProjects(projectsData);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching filtered projects:', err);
      } finally {
        setLoading(false);
      }
    };

    if (selectedFilter !== "All") {
      fetchFilteredProjects();
    } else {
      // Fetch all projects when "All" is selected
      const fetchAllProjects = async () => {
        try {
          setLoading(true);
          const projectsData = await apiService.getProjects();
          setProjects(projectsData);
        } catch (err) {
          setError(err.message);
        } finally {
          setLoading(false);
        }
      };
      fetchAllProjects();
    }
  }, [selectedFilter]);

  const filters = ["All", ...allTags];

  if (loading) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#38FF62] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[#232323]/70 font-mono text-sm uppercase tracking-wider">Loading projects...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 mb-4">Error loading projects: {error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="bg-[#38FF62] text-[#232323] px-6 py-2 font-mono text-sm uppercase tracking-wider"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <p className="font-mono text-sm uppercase tracking-wider text-[#232323]/70 mb-4">Portfolio</p>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-normal text-[#232323] uppercase leading-none mb-8">
              Projects
            </h1>
            <p className="text-xl text-[#232323]/70 max-w-3xl leading-relaxed">
              A collection of data analysis projects showcasing my expertise in transforming raw data into actionable business insights.
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex items-center gap-4 mb-12 overflow-x-auto pb-4">
            <div className="flex items-center gap-2 text-[#232323]/70 whitespace-nowrap">
              <Filter size={16} />
              <span className="font-mono text-sm uppercase tracking-wider">Filter:</span>
            </div>
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`font-mono text-sm uppercase tracking-wider px-4 py-2 border transition-all whitespace-nowrap ${
                  selectedFilter === filter
                    ? "bg-[#38FF62] text-[#232323] border-[#38FF62]"
                    : "bg-white text-[#232323] border-[#232323]/20 hover:border-[#232323]/40"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="pb-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className="group bg-white border border-[#232323]/10 overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1"
              >
                {/* Project Image */}
                <div className="aspect-video bg-[#232323]/5 overflow-hidden">
                  <img 
                    src={project.images[0]} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                
                {/* Project Content */}
                <div className="p-8">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span 
                        key={tag} 
                        className="font-mono text-xs uppercase tracking-wider text-[#232323]/70 bg-[#232323]/5 px-2 py-1"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <h3 className="text-2xl font-semibold text-[#232323] mb-2">
                    {project.title}
                  </h3>
                  <p className="text-[#232323]/70 text-sm font-mono uppercase tracking-wider mb-4">
                    {project.subtitle}
                  </p>
                  <p className="text-[#232323] leading-relaxed mb-6">
                    {project.summary}
                  </p>
                  
                  {/* Impact */}
                  <div className="bg-[#38FF62]/10 p-4 mb-6">
                    <p className="font-mono text-xs uppercase tracking-wider text-[#232323]/70 mb-2">Impact</p>
                    <p className="text-[#232323] font-semibold">{project.impact}</p>
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-3">
                    <Link
                      to={`/projects/${project.id}`}
                      className="bg-[#38FF62] hover:bg-[#2AE052] text-[#232323] px-4 py-2 font-mono text-xs uppercase tracking-wider transition-all flex items-center gap-2"
                    >
                      View Details
                    </Link>
                    
                    <a
                      href={project.demo_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border border-[#232323] hover:bg-[#232323] hover:text-white px-4 py-2 font-mono text-xs uppercase tracking-wider transition-all flex items-center gap-2"
                    >
                      <ExternalLink size={14} />
                      Live Demo
                    </a>
                    
                    <a
                      href={project.github_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border border-[#232323] hover:bg-[#232323] hover:text-white px-4 py-2 font-mono text-xs uppercase tracking-wider transition-all flex items-center gap-2"
                    >
                      <Github size={14} />
                      Code
                    </a>
                    
                    <a
                      href={project.case_study_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border border-[#232323] hover:bg-[#232323] hover:text-white px-4 py-2 font-mono text-xs uppercase tracking-wider transition-all flex items-center gap-2"
                    >
                      <FileText size={14} />
                      Case Study
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {projects.length === 0 && !loading && (
            <div className="text-center py-16">
              <p className="text-[#232323]/70 text-lg">No projects found with the selected filter.</p>
              <button
                onClick={() => setSelectedFilter("All")}
                className="mt-4 text-[#38FF62] hover:text-[#2AE052] font-mono text-sm uppercase tracking-wider"
              >
                Show All Projects
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default ProjectsPage;