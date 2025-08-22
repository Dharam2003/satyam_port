import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ExternalLink, Github, FileText, Clock, Users, Target, TrendingUp, ChevronRight } from "lucide-react";
import { apiService } from "../services/api.js";

const ProjectDetail = () => {
  const { projectId } = useParams();
  const [project, setProject] = useState(null);
  const [otherProjects, setOtherProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProjectData = async () => {
      try {
        setLoading(true);
        const [projectData, allProjects] = await Promise.all([
          apiService.getProject(projectId),
          apiService.getProjects()
        ]);
        
        setProject(projectData);
        // Filter out current project from other projects
        setOtherProjects(allProjects.filter(p => p.id !== projectId));
      } catch (err) {
        setError(err.message);
        console.error('Error fetching project data:', err);
      } finally {
        setLoading(false);
      }
    };

    if (projectId) {
      fetchProjectData();
    }
  }, [projectId]);

  if (loading) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#38FF62] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[#232323]/70 font-mono text-sm uppercase tracking-wider">Loading project...</p>
        </div>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-normal text-[#232323] mb-4">Project Not Found</h1>
          <p className="text-[#232323]/70 mb-6">{error || "The requested project could not be found."}</p>
          <Link to="/projects" className="text-[#38FF62] hover:text-[#2AE052] font-mono text-sm uppercase tracking-wider">
            Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20">
      {/* Back Button */}
      <div className="px-6 lg:px-12 py-8">
        <div className="max-w-7xl mx-auto">
          <Link 
            to="/projects"
            className="inline-flex items-center gap-2 font-mono text-sm uppercase tracking-wider text-[#232323]/70 hover:text-[#232323] transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Projects
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <section className="px-6 lg:px-12 pb-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <span 
                    key={tag} 
                    className="font-mono text-xs uppercase tracking-wider text-[#232323] bg-[#38FF62] px-3 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              
              <h1 className="text-4xl md:text-6xl font-normal text-[#232323] uppercase leading-none mb-4">
                {project.title}
              </h1>
              <p className="text-lg text-[#232323]/70 font-mono uppercase tracking-wider mb-8">
                {project.subtitle}
              </p>
              
              <p className="text-xl text-[#232323] leading-relaxed mb-8">
                {project.summary}
              </p>
              
              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4">
                <a
                  href={project.demo_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#38FF62] hover:bg-[#2AE052] text-[#232323] px-6 py-3 font-mono text-sm uppercase tracking-wider transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
                >
                  <ExternalLink size={16} />
                  Live Demo
                </a>
                
                <a
                  href={project.github_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-[#232323] hover:bg-[#232323] hover:text-white px-6 py-3 font-mono text-sm uppercase tracking-wider transition-all flex items-center gap-2"
                >
                  <Github size={16} />
                  View Code
                </a>
                
                <a
                  href={project.case_study_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-[#232323] hover:bg-[#232323] hover:text-white px-6 py-3 font-mono text-sm uppercase tracking-wider transition-all flex items-center gap-2"
                >
                  <FileText size={16} />
                  Case Study
                </a>
              </div>
            </div>
            
            <div>
              <div className="aspect-video bg-[#232323]/5 overflow-hidden">
                <img 
                  src={project.images[0]} 
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Stats */}
      <section className="py-12 px-6 lg:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <Clock className="w-8 h-8 mx-auto mb-3 text-[#38FF62]" />
              <p className="font-mono text-xs uppercase tracking-wider text-[#232323]/70 mb-1">Duration</p>
              <p className="text-lg font-semibold text-[#232323]">{project.details.duration}</p>
            </div>
            
            <div className="text-center">
              <Users className="w-8 h-8 mx-auto mb-3 text-[#38FF62]" />
              <p className="font-mono text-xs uppercase tracking-wider text-[#232323]/70 mb-1">Team Size</p>
              <p className="text-lg font-semibold text-[#232323]">{project.details.team_size}</p>
            </div>
            
            <div className="text-center">
              <Target className="w-8 h-8 mx-auto mb-3 text-[#38FF62]" />
              <p className="font-mono text-xs uppercase tracking-wider text-[#232323]/70 mb-1">Technologies</p>
              <p className="text-lg font-semibold text-[#232323]">{project.details.technologies.length}</p>
            </div>
            
            <div className="text-center">
              <TrendingUp className="w-8 h-8 mx-auto mb-3 text-[#38FF62]" />
              <p className="font-mono text-xs uppercase tracking-wider text-[#232323]/70 mb-1">Impact</p>
              <p className="text-lg font-semibold text-[#232323]">High</p>
            </div>
          </div>
        </div>
      </section>

      {/* Project Details */}
      <section className="py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Problem & Solution */}
            <div>
              <h2 className="text-3xl md:text-5xl font-normal text-[#232323] uppercase leading-none mb-8">
                The Challenge
              </h2>
              <p className="text-lg text-[#232323] leading-relaxed mb-12">
                {project.problem}
              </p>
              
              <h2 className="text-3xl md:text-5xl font-normal text-[#232323] uppercase leading-none mb-8">
                The Solution
              </h2>
              <p className="text-lg text-[#232323] leading-relaxed mb-8">
                {project.solution}
              </p>
              
              {/* Impact Highlight */}
              <div className="bg-[#38FF62]/10 p-6 border-l-4 border-[#38FF62]">
                <p className="font-mono text-xs uppercase tracking-wider text-[#232323]/70 mb-2">Project Impact</p>
                <p className="text-xl font-semibold text-[#232323]">{project.impact}</p>
              </div>
            </div>
            
            {/* Technologies & Insights */}
            <div>
              <h3 className="text-2xl font-normal text-[#232323] uppercase mb-6">Technologies Used</h3>
              <div className="flex flex-wrap gap-3 mb-12">
                {project.details.technologies.map((tech) => (
                  <span 
                    key={tech}
                    className="bg-white border border-[#232323]/20 text-[#232323] px-4 py-2 font-mono text-sm uppercase tracking-wider"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              
              <h3 className="text-2xl font-normal text-[#232323] uppercase mb-6">Key Insights</h3>
              <div className="space-y-4">
                {project.details.key_insights.map((insight, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <ChevronRight className="w-5 h-5 text-[#38FF62] mt-1 flex-shrink-0" />
                    <p className="text-[#232323] leading-relaxed">{insight}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Gallery */}
      <section className="py-24 px-6 lg:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-normal text-[#232323] uppercase leading-none mb-12">
            Project Gallery
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {project.images.map((image, index) => (
              <div key={index} className="aspect-video bg-[#232323]/5 overflow-hidden">
                <img 
                  src={image} 
                  alt={`${project.title} screenshot ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Other Projects */}
      <section className="py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-3xl md:text-5xl font-normal text-[#232323] uppercase leading-none">
              Other Projects
            </h2>
            <Link 
              to="/projects"
              className="border border-[#232323] hover:bg-[#232323] hover:text-white px-6 py-3 font-mono text-sm uppercase tracking-wider transition-all"
            >
              View All
            </Link>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {otherProjects.slice(0, 3).map((otherProject) => (
              <Link
                key={otherProject.id}
                to={`/projects/${otherProject.id}`}
                className="group bg-white border border-[#232323]/10 p-6 hover:shadow-lg transition-all hover:-translate-y-1"
              >
                <div className="aspect-video bg-[#232323]/5 mb-4 overflow-hidden">
                  <img 
                    src={otherProject.images[0]} 
                    alt={otherProject.title}
                    className="w-full h-full object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                
                <h3 className="text-lg font-semibold text-[#232323] mb-2 group-hover:text-[#38FF62] transition-colors">
                  {otherProject.title}
                </h3>
                <p className="text-[#232323]/70 text-sm leading-relaxed">
                  {otherProject.summary.substring(0, 100)}...
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectDetail;