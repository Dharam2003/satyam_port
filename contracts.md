# Data Analyst Portfolio - Backend API Contracts

## Overview
This document outlines the API contracts for integrating the frontend portfolio with the FastAPI backend and MongoDB database.

## Database Models

### 1. Personal Information
**Collection**: `personal_info`
```python
{
  "_id": ObjectId,
  "name": "Satyam Mourya",
  "title": "Data Analyst",
  "email": "sat2006work@gmail.com",
  "phone": "(+91) 8349899191",
  "location": "Bangalore, India",
  "linkedin": "https://www.linkedin.com/in/satyam-mourya-2838211ab",
  "github": "https://github.com/satyammourya",
  "summary": "Professional summary text",
  "created_at": datetime,
  "updated_at": datetime
}
```

### 2. Skills
**Collection**: `skills`
```python
{
  "_id": ObjectId,
  "category": "Programming",
  "skills": ["Python", "R", "SQL"],
  "order": 1,
  "created_at": datetime
}
```

### 3. Experience
**Collection**: `experience`
```python
{
  "_id": ObjectId,
  "title": "Analyst",
  "company": "Oitoims",
  "period": "06/2025 - Present",
  "responsibilities": ["responsibility1", "responsibility2"],
  "order": 1,
  "created_at": datetime
}
```

### 4. Education
**Collection**: `education`
```python
{
  "_id": ObjectId,
  "degree": "Masters of Business Administration (MBA)",
  "field": "Business Analytics",
  "institution": "Presidency University",
  "period": "09/2022 - 04/2024",
  "order": 1,
  "created_at": datetime
}
```

### 5. Projects
**Collection**: `projects`
```python
{
  "_id": ObjectId,
  "id": "bike-sharing-analysis", // URL slug
  "title": "Bike Sharing Demand Analysis",
  "subtitle": "Predictive Analytics & Business Intelligence",
  "tags": ["Python", "Machine Learning", "Power BI"],
  "summary": "Brief summary",
  "problem": "Problem description",
  "solution": "Solution description",
  "impact": "Impact statement",
  "demo_link": "https://demo-url.com",
  "github_link": "https://github.com/...",
  "case_study_link": "/case-studies/...",
  "images": ["image1.jpg", "image2.jpg"],
  "details": {
    "duration": "3 months",
    "team_size": "Solo project",
    "technologies": ["Python", "Pandas"],
    "key_insights": ["insight1", "insight2"]
  },
  "featured": true,
  "order": 1,
  "created_at": datetime,
  "updated_at": datetime
}
```

### 6. Blog Posts
**Collection**: `blog_posts`
```python
{
  "_id": ObjectId,
  "id": "data-cleaning-sql", // URL slug
  "title": "Mastering Data Cleaning Techniques in SQL",
  "excerpt": "Brief excerpt",
  "content": "Full blog content in markdown",
  "date": datetime,
  "read_time": "8 min read",
  "tags": ["SQL", "Data Cleaning"],
  "image": "image-url.jpg",
  "published": true,
  "created_at": datetime,
  "updated_at": datetime
}
```

### 7. Testimonials
**Collection**: `testimonials`
```python
{
  "_id": ObjectId,
  "name": "Priya Sharma",
  "role": "Senior Manager, Oitoims",
  "content": "Testimonial text",
  "avatar": "avatar-url.jpg",
  "order": 1,
  "active": true,
  "created_at": datetime
}
```

### 8. Contact Messages
**Collection**: `contact_messages`
```python
{
  "_id": ObjectId,
  "name": "Sender Name",
  "email": "sender@email.com",
  "subject": "Message Subject",
  "message": "Message content",
  "status": "unread", // unread, read, replied
  "created_at": datetime
}
```

## API Endpoints

### Personal Information
- `GET /api/personal-info` - Get personal information
- `PUT /api/personal-info` - Update personal information (admin)

### Skills
- `GET /api/skills` - Get all skills grouped by category
- `POST /api/skills` - Add new skill category (admin)
- `PUT /api/skills/{id}` - Update skill category (admin)
- `DELETE /api/skills/{id}` - Delete skill category (admin)

### Experience
- `GET /api/experience` - Get all experience entries
- `POST /api/experience` - Add new experience (admin)
- `PUT /api/experience/{id}` - Update experience (admin)
- `DELETE /api/experience/{id}` - Delete experience (admin)

### Education
- `GET /api/education` - Get all education entries
- `POST /api/education` - Add new education (admin)
- `PUT /api/education/{id}` - Update education (admin)
- `DELETE /api/education/{id}` - Delete education (admin)

### Projects
- `GET /api/projects` - Get all projects (with optional filter by tag)
- `GET /api/projects/featured` - Get featured projects only
- `GET /api/projects/{project_id}` - Get specific project by slug
- `POST /api/projects` - Create new project (admin)
- `PUT /api/projects/{id}` - Update project (admin)
- `DELETE /api/projects/{id}` - Delete project (admin)

### Blog Posts
- `GET /api/blog` - Get all published blog posts
- `GET /api/blog/{post_id}` - Get specific blog post by slug
- `POST /api/blog` - Create new blog post (admin)
- `PUT /api/blog/{id}` - Update blog post (admin)
- `DELETE /api/blog/{id}` - Delete blog post (admin)

### Testimonials
- `GET /api/testimonials` - Get all active testimonials
- `POST /api/testimonials` - Add new testimonial (admin)
- `PUT /api/testimonials/{id}` - Update testimonial (admin)
- `DELETE /api/testimonials/{id}` - Delete testimonial (admin)

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/contact/messages` - Get all contact messages (admin)
- `PUT /api/contact/messages/{id}` - Update message status (admin)

## Frontend Integration Plan

### Files to Update:
1. **Remove mock.js imports** from all components
2. **Update HomePage.js**: 
   - Fetch personal info, skills, experience, featured projects, testimonials
   - API calls: `/api/personal-info`, `/api/skills`, `/api/experience`, `/api/projects/featured`, `/api/testimonials`

3. **Update ProjectsPage.js**:
   - Fetch all projects with optional filtering
   - API call: `/api/projects?tag={selectedFilter}`

4. **Update ProjectDetail.js**:
   - Fetch specific project by slug
   - API call: `/api/projects/{projectId}`

5. **Update BlogPage.js**:
   - Fetch all blog posts
   - API call: `/api/blog`

6. **Update ContactPage.js**:
   - Submit contact form to backend
   - API call: `POST /api/contact`

### API Service Layer:
Create `/app/frontend/src/services/api.js` for centralized API calls using axios.

### Error Handling:
- Loading states for all API calls
- Error boundaries for failed requests
- Fallback content when data is unavailable

### Environment Variables:
- Use existing `REACT_APP_BACKEND_URL` for all API calls
- All endpoints prefixed with `/api` for Kubernetes routing

## Mock Data Migration:
The current mock data in `mock.js` will be seeded into MongoDB collections during backend setup to ensure seamless transition from frontend-only to full-stack application.

## Testing Strategy:
1. **Backend API Testing**: Test all CRUD operations
2. **Frontend Integration Testing**: Verify API calls and data rendering
3. **Contact Form Testing**: Ensure form submission and email functionality
4. **Error Handling Testing**: Test network failures and invalid responses