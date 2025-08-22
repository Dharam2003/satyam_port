import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Calendar, Clock, Tag } from "lucide-react";
import { apiService } from "../services/api.js";

const BlogPage = () => {
  const [blogPosts, setBlogPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBlogPosts = async () => {
      try {
        setLoading(true);
        const postsData = await apiService.getBlogPosts();
        setBlogPosts(postsData);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching blog posts:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogPosts();
  }, []);

  if (loading) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#38FF62] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[#232323]/70 font-mono text-sm uppercase tracking-wider">Loading blog posts...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-500 mb-4">Error loading blog posts: {error}</p>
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
            <p className="font-mono text-sm uppercase tracking-wider text-[#232323]/70 mb-4">Insights & Articles</p>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-normal text-[#232323] uppercase leading-none mb-8">
              Blog
            </h1>
            <p className="text-xl text-[#232323]/70 max-w-3xl leading-relaxed">
              Sharing insights, tutorials, and thoughts on data analysis, visualization techniques, and industry best practices.
            </p>
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="pb-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          {blogPosts.length > 0 ? (
            <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
              {blogPosts.map((post) => (
                <article
                  key={post.id}
                  className="group bg-white border border-[#232323]/10 overflow-hidden hover:shadow-lg transition-all hover:-translate-y-1"
                >
                  {/* Post Image */}
                  <div className="aspect-video bg-[#232323]/5 overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform group-hover:scale-105"
                    />
                  </div>
                  
                  {/* Post Content */}
                  <div className="p-6">
                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.tags.map((tag) => (
                        <span 
                          key={tag} 
                          className="flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-[#232323]/70 bg-[#232323]/5 px-2 py-1"
                        >
                          <Tag size={10} />
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <h2 className="text-xl font-semibold text-[#232323] mb-3 group-hover:text-[#38FF62] transition-colors leading-tight">
                      {post.title}
                    </h2>
                    
                    <p className="text-[#232323]/70 leading-relaxed mb-4">
                      {post.excerpt}
                    </p>
                    
                    {/* Meta Info */}
                    <div className="flex items-center gap-4 text-sm font-mono uppercase tracking-wider text-[#232323]/70">
                      <div className="flex items-center gap-1">
                        <Calendar size={14} />
                        {new Date(post.date).toLocaleDateString('en-US', { 
                          month: 'short', 
                          day: 'numeric', 
                          year: 'numeric' 
                        })}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock size={14} />
                        {post.read_time}
                      </div>
                    </div>
                    
                    {/* Read More Button */}
                    <div className="mt-6">
                      <button className="font-mono text-xs uppercase tracking-wider text-[#38FF62] hover:text-[#2AE052] transition-colors">
                        Read More →
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-[#232323]/70 text-lg mb-4">No blog posts available at the moment.</p>
              <p className="text-[#232323]/70">Check back soon for new content!</p>
            </div>
          )}
          
          {/* Coming Soon Message */}
          <div className="text-center mt-16 p-12 bg-white border border-[#232323]/10">
            <h3 className="text-2xl font-normal text-[#232323] uppercase mb-4">More Articles Coming Soon</h3>
            <p className="text-[#232323]/70 leading-relaxed max-w-2xl mx-auto">
              I'm working on more in-depth articles covering advanced data analysis techniques, 
              visualization best practices, and insights from real-world projects. 
              Stay tuned for updates!
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPage;