import React, { useState, useEffect } from "react";
import { Mail, Phone, MapPin, Linkedin, Github, Send, CheckCircle } from "lucide-react";
import { apiService } from "../services/api.js";

const ContactPage = () => {
  const [personalInfo, setPersonalInfo] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPersonalInfo = async () => {
      try {
        const data = await apiService.getPersonalInfo();
        setPersonalInfo(data);
      } catch (err) {
        console.error('Error fetching personal info:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPersonalInfo();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await apiService.submitContactForm(formData);
      setIsSubmitted(true);
      
      // Reset form after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: ''
        });
      }, 3000);
    } catch (err) {
      setSubmitError(err.message || 'Failed to send message. Please try again.');
      console.error('Error submitting contact form:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#38FF62] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[#232323]/70 font-mono text-sm uppercase tracking-wider">Loading contact info...</p>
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
            <p className="font-mono text-sm uppercase tracking-wider text-[#232323]/70 mb-4">Get In Touch</p>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-normal text-[#232323] uppercase leading-none mb-8">
              Contact
            </h1>
            <p className="text-xl text-[#232323]/70 max-w-3xl leading-relaxed">
              Let's discuss how data-driven insights can transform your business. 
              I'm always open to new opportunities and interesting projects.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="pb-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl md:text-5xl font-normal text-[#232323] uppercase leading-none mb-12">
                Let's Connect
              </h2>
              
              {personalInfo && (
                <div className="space-y-8 mb-12">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#38FF62] flex items-center justify-center">
                      <Mail className="w-6 h-6 text-[#232323]" />
                    </div>
                    <div>
                      <p className="font-mono text-xs uppercase tracking-wider text-[#232323]/70 mb-1">Email</p>
                      <a 
                        href={`mailto:${personalInfo.email}`}
                        className="text-lg text-[#232323] hover:text-[#38FF62] transition-colors"
                      >
                        {personalInfo.email}
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#38FF62] flex items-center justify-center">
                      <Phone className="w-6 h-6 text-[#232323]" />
                    </div>
                    <div>
                      <p className="font-mono text-xs uppercase tracking-wider text-[#232323]/70 mb-1">Phone</p>
                      <a 
                        href={`tel:${personalInfo.phone}`}
                        className="text-lg text-[#232323] hover:text-[#38FF62] transition-colors"
                      >
                        {personalInfo.phone}
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#38FF62] flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-[#232323]" />
                    </div>
                    <div>
                      <p className="font-mono text-xs uppercase tracking-wider text-[#232323]/70 mb-1">Location</p>
                      <p className="text-lg text-[#232323]">{personalInfo.location}</p>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Social Links */}
              <div>
                <p className="font-mono text-sm uppercase tracking-wider text-[#232323]/70 mb-6">Find Me Online</p>
                <div className="flex gap-4">
                  {personalInfo?.linkedin && (
                    <a 
                      href={personalInfo.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 border border-[#232323] flex items-center justify-center hover:bg-[#232323] hover:text-white transition-all"
                    >
                      <Linkedin size={20} />
                    </a>
                  )}
                  {personalInfo?.github && (
                    <a 
                      href={personalInfo.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 border border-[#232323] flex items-center justify-center hover:bg-[#232323] hover:text-white transition-all"
                    >
                      <Github size={20} />
                    </a>
                  )}
                </div>
              </div>
            </div>
            
            {/* Contact Form */}
            <div className="bg-white p-8 border border-[#232323]/10">
              <h3 className="text-2xl font-normal text-[#232323] uppercase mb-8">
                Send Message
              </h3>
              
              {isSubmitted ? (
                <div className="text-center py-12">
                  <CheckCircle className="w-16 h-16 text-[#38FF62] mx-auto mb-4" />
                  <h4 className="text-xl font-semibold text-[#232323] mb-2">Message Sent!</h4>
                  <p className="text-[#232323]/70">Thank you for reaching out. I'll get back to you soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block font-mono text-xs uppercase tracking-wider text-[#232323]/70 mb-2">
                        Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        disabled={isSubmitting}
                        className="w-full p-3 border border-[#232323]/20 focus:border-[#38FF62] focus:outline-none transition-colors text-[#232323] disabled:bg-gray-100"
                        placeholder="Your full name"
                      />
                    </div>
                    
                    <div>
                      <label className="block font-mono text-xs uppercase tracking-wider text-[#232323]/70 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        disabled={isSubmitting}
                        className="w-full p-3 border border-[#232323]/20 focus:border-[#38FF62] focus:outline-none transition-colors text-[#232323] disabled:bg-gray-100"
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-[#232323]/70 mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      disabled={isSubmitting}
                      className="w-full p-3 border border-[#232323]/20 focus:border-[#38FF62] focus:outline-none transition-colors text-[#232323] disabled:bg-gray-100"
                      placeholder="What's this about?"
                    />
                  </div>
                  
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-[#232323]/70 mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      disabled={isSubmitting}
                      rows={6}
                      className="w-full p-3 border border-[#232323]/20 focus:border-[#38FF62] focus:outline-none transition-colors text-[#232323] resize-vertical disabled:bg-gray-100"
                      placeholder="Tell me about your project or how I can help..."
                    />
                  </div>
                  
                  {submitError && (
                    <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-sm">
                      {submitError}
                    </div>
                  )}
                  
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#38FF62] hover:bg-[#2AE052] disabled:bg-gray-400 text-[#232323] py-4 font-mono text-sm uppercase tracking-wider transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2 disabled:hover:scale-100"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-[#232323] border-t-transparent rounded-full animate-spin"></div>
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-24 px-6 lg:px-12 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-normal text-[#232323] uppercase leading-none mb-8">
            Ready to Start?
          </h2>
          <p className="text-xl text-[#232323]/70 leading-relaxed mb-8">
            Whether you need help with data analysis, dashboard creation, or strategic insights, 
            I'm here to help transform your data into actionable business intelligence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
            {personalInfo && (
              <>
                <a 
                  href={`mailto:${personalInfo.email}`}
                  className="bg-[#38FF62] hover:bg-[#2AE052] text-[#232323] px-8 py-4 font-mono text-sm uppercase tracking-wider transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
                >
                  <Mail size={16} />
                  Email Me
                </a>
                <a 
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-[#232323] hover:bg-[#232323] hover:text-white px-8 py-4 font-mono text-sm uppercase tracking-wider transition-all flex items-center gap-2"
                >
                  <Linkedin size={16} />
                  Connect on LinkedIn
                </a>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;