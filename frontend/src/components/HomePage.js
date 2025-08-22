import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, BarChart3, Database, Brain, TrendingUp, Award, MapPin, Mail, Phone, Linkedin, Github, ExternalLink } from "lucide-react";
import { apiService } from "../services/api.js";

const HomePage = () => {
  const [currentText, setCurrentText] = useState(0);
  const [personalInfo, setPersonalInfo] = useState(null);
  const [skills, setSkills] = useState({});
  const [experience, setExperience] = useState([]);
  const [projects, setProjects] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const heroTexts = ["insights", "decisions", "action", "growth"];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % heroTexts.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [
          personalData,
          skillsData,
          experienceData,
          projectsData,
          testimonialsData
        ] = await Promise.all([
          apiService.getPersonalInfo(),
          apiService.getSkills(),
          apiService.getExperience(),
          apiService.getFeaturedProjects(),
          apiService.getTestimonials()
        ]);

        setPersonalInfo(personalData);
        setSkills(skillsData);
        setExperience(experienceData);
        setProjects(projectsData);
        setTestimonials(testimonialsData);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching homepage data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const skillIcons = {
    "Programming": <Brain className="w-6 h-6" />,
    "Data Visualization": <BarChart3 className="w-6 h-6" />,
    "Databases": <Database className="w-6 h-6" />,
    "Analytics": <TrendingUp className="w-6 h-6" />,
    "Tools": <Award className="w-6 h-6" />,
    "Other": <ChevronRight className="w-6 h-6" />
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#38FF62] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[#232323]/70 font-mono text-sm uppercase tracking-wider">Loading...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 mb-4">Error loading data: {error}</p>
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
    <div className="relative">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 lg:px-12">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-normal text-[#232323] leading-none uppercase tracking-tight mb-6">
              Hi, I'm {personalInfo?.name?.split(' ')[0] || 'Satyam'}
            </h1>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-2xl md:text-4xl lg:text-5xl font-normal text-[#232323] leading-tight">
              <span>I turn data into</span>
              <span 
                key={currentText} 
                className="text-[#38FF62] animate-pulse"
              >
                {heroTexts[currentText]}
              </span>
            </div>
          </div>
          
          <p className="text-lg md:text-xl text-[#232323]/70 max-w-3xl mx-auto mb-12 leading-relaxed">
            {personalInfo?.summary || "Loading summary..."}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
            <Link 
              to="/projects"
              className="bg-[#38FF62] hover:bg-[#2AE052] text-[#232323] px-8 py-4 font-mono text-sm uppercase tracking-wider transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
            >
              View My Work <ChevronRight size={16} />
            </Link>
            
            <button className="border border-[#232323] hover:bg-[#232323]/5 text-[#232323] px-8 py-4 font-mono text-sm uppercase tracking-wider transition-all flex items-center gap-2">
              Download Resume <ExternalLink size={16} />
            </button>
          </div>
          
          {/* Contact Info */}
          {personalInfo && (
            <div className="flex flex-wrap items-center justify-center gap-6 mt-12 text-sm text-[#232323]/70 font-mono uppercase tracking-wider">
              <div className="flex items-center gap-2">
                <MapPin size={16} />
                {personalInfo.location}
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} />
                {personalInfo.email}
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} />
                {personalInfo.phone}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <p className="font-mono text-sm uppercase tracking-wider text-[#232323]/70 mb-4">About Me</p>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-normal text-[#232323] uppercase leading-none mb-8">
              Data Professional
            </h2>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <p className="text-lg text-[#232323] leading-relaxed mb-8">
                {personalInfo?.summary || "Loading summary..."}
              </p>
              
              <div className="flex gap-4">
                {personalInfo?.linkedin && (
                  <a 
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 border border-[#232323] hover:bg-[#232323] hover:text-white transition-all"
                  >
                    <Linkedin size={20} />
                  </a>
                )}
                {personalInfo?.github && (
                  <a 
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 border border-[#232323] hover:bg-[#232323] hover:text-white transition-all"
                  >
                    <Github size={20} />
                  </a>
                )}
              </div>
            </div>
            
            <div>
              <h3 className="font-mono text-sm uppercase tracking-wider text-[#232323] mb-6">Experience</h3>
              <div className="space-y-6">
                {experience.map((exp, index) => (
                  <div key={index} className="border-l-2 border-[#38FF62] pl-6">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                      <h4 className="font-semibold text-[#232323]">{exp.title}</h4>
                      <span className="font-mono text-xs uppercase tracking-wider text-[#232323]/70">{exp.period}</span>
                    </div>
                    <p className="text-sm text-[#232323]/70 mb-3">{exp.company}</p>
                    <ul className="space-y-2">
                      {exp.responsibilities.map((resp, idx) => (
                        <li key={idx} className="text-sm text-[#232323] leading-relaxed">• {resp}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-24 px-6 lg:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <p className="font-mono text-sm uppercase tracking-wider text-[#232323]/70 mb-4">Technical Skills</p>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-normal text-[#232323] uppercase leading-none mb-8">
              Expertise
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Object.entries(skills).map(([category, skillList]) => (
              <div key={category} className="border border-[#232323]/10 p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  {skillIcons[category]}
                  <h3 className="font-mono text-sm uppercase tracking-wider text-[#232323]">{category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skillList.map((skill) => (
                    <span 
                      key={skill}
                      className="bg-[#232323]/5 text-[#232323] px-3 py-1 text-sm font-mono uppercase tracking-wider"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-16">
            <div>
              <p className="font-mono text-sm uppercase tracking-wider text-[#232323]/70 mb-4">Selected Work</p>
              <h2 className="text-4xl md:text-6xl lg:text-7xl font-normal text-[#232323] uppercase leading-none">
                Projects
              </h2>
            </div>
            <Link 
              to="/projects"
              className="border border-[#232323] hover:bg-[#232323] hover:text-white px-6 py-3 font-mono text-sm uppercase tracking-wider transition-all"
            >
              View All
            </Link>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {projects.slice(0, 4).map((project, index) => (
              <Link
                key={project.id}
                to={`/projects/${project.id}`}
                className="group bg-white border border-[#232323]/10 p-8 hover:shadow-lg transition-all hover:-translate-y-1"
              >
                <div className="aspect-video bg-[#232323]/5 mb-6 overflow-hidden">
                  <img 
                    src={project.images[0]} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="font-mono text-xs uppercase tracking-wider text-[#232323]/70 bg-[#232323]/5 px-2 py-1">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <h3 className="text-xl font-semibold text-[#232323] mb-2 group-hover:text-[#38FF62] transition-colors">
                  {project.title}
                </h3>
                <p className="text-[#232323]/70 mb-4 leading-relaxed">
                  {project.summary}
                </p>
                <p className="font-mono text-xs uppercase tracking-wider text-[#38FF62]">
                  {project.impact}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 lg:px-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <p className="font-mono text-sm uppercase tracking-wider text-[#232323]/70 mb-4">What Others Say</p>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-normal text-[#232323] uppercase leading-none">
              Testimonials
            </h2>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="border border-[#232323]/10 p-8">
                <p className="text-lg text-[#232323] leading-relaxed mb-6 italic">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center gap-4">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name}
                    className="w-12 h-12 object-cover"
                  />
                  <div>
                    <p className="font-semibold text-[#232323]">{testimonial.name}</p>
                    <p className="font-mono text-xs uppercase tracking-wider text-[#232323]/70">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;