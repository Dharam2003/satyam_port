#!/usr/bin/env python3
"""
Data seeding script for the Data Analyst Portfolio
Populates MongoDB with initial data from the frontend mock
"""

import asyncio
import os
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv
from datetime import datetime
from pathlib import Path

# Load environment variables
ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

async def seed_personal_info():
    """Seed personal information"""
    personal_info = {
        "name": "Satyam Mourya",
        "title": "Data Analyst",
        "email": "sat2006work@gmail.com",
        "phone": "(+91) 8349899191",
        "location": "Bangalore, India",
        "linkedin": "https://www.linkedin.com/in/satyam-mourya-2838211ab",
        "github": "https://github.com/satyammourya",
        "summary": "Data professional with a proven ability to build and manage data pipelines, ensuring high-quality data. Skilled in refining strategic KPIs and deploying advanced Power BI dashboards to provide actionable insights. Expertise in streamlining reporting and enabling data-driven decisions to support business goals.",
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    }
    
    await db.personal_info.delete_many({})
    await db.personal_info.insert_one(personal_info)
    print("✅ Personal info seeded")

async def seed_skills():
    """Seed skills data"""
    skills_data = [
        {
            "category": "Programming",
            "skills": ["Python", "R", "SQL", "C Programming"],
            "order": 1,
            "created_at": datetime.utcnow()
        },
        {
            "category": "Data Visualization",
            "skills": ["Power BI", "Tableau", "Matplotlib", "Seaborn"],
            "order": 2,
            "created_at": datetime.utcnow()
        },
        {
            "category": "Databases",
            "skills": ["MySQL", "PostgreSQL", "JSON"],
            "order": 3,
            "created_at": datetime.utcnow()
        },
        {
            "category": "Analytics",
            "skills": ["Statistical Analysis", "Machine Learning", "Data Analysis"],
            "order": 4,
            "created_at": datetime.utcnow()
        },
        {
            "category": "Tools",
            "skills": ["Excel", "ETL", "ERP Management", "SAP", "Web Scraping"],
            "order": 5,
            "created_at": datetime.utcnow()
        },
        {
            "category": "Other",
            "skills": ["Report Automation", "Data Pipelines", "KPI Development"],
            "order": 6,
            "created_at": datetime.utcnow()
        }
    ]
    
    await db.skills.delete_many({})
    await db.skills.insert_many(skills_data)
    print("✅ Skills seeded")

async def seed_experience():
    """Seed experience data"""
    experience_data = [
        {
            "title": "Analyst",
            "company": "Oitoims",
            "period": "06/2025 - Present",
            "responsibilities": [
                "Structured and managed data pipelines, building databases and governance to streamline reporting and improve data accessibility.",
                "Assisted with the continuous refinement of KPIs and deployed advanced Power BI dashboards to facilitate proactive adjustments and provide actionable insights."
            ],
            "order": 1,
            "created_at": datetime.utcnow()
        },
        {
            "title": "Management Trainee Analyst",
            "company": "Storeking",
            "period": "05/2024 - 05/2025",
            "responsibilities": [
                "Transformed raw data from diverse sources into structured databases, enabling accurate and efficient reporting for key stakeholders.",
                "Collaborated with project teams to define and refine KPIs and designed interactive dashboards using Power BI to provide critical insights and support data-driven decision-making."
            ],
            "order": 2,
            "created_at": datetime.utcnow()
        }
    ]
    
    await db.experience.delete_many({})
    await db.experience.insert_many(experience_data)
    print("✅ Experience seeded")

async def seed_education():
    """Seed education data"""
    education_data = [
        {
            "degree": "Masters of Business Administration (MBA)",
            "field": "Business Analytics",
            "institution": "Presidency University",
            "period": "09/2022 - 04/2024",
            "order": 1,
            "created_at": datetime.utcnow()
        },
        {
            "degree": "Bachelors of Technology (B Tech)",
            "field": "Computer Science and Engineering",
            "institution": "Presidency University",
            "period": "08/2018 - 04/2022",
            "order": 2,
            "created_at": datetime.utcnow()
        }
    ]
    
    await db.education.delete_many({})
    await db.education.insert_many(education_data)
    print("✅ Education seeded")

async def seed_projects():
    """Seed projects data"""
    projects_data = [
        {
            "id": "bike-sharing-analysis",
            "title": "Bike Sharing Demand Analysis",
            "subtitle": "Predictive Analytics & Business Intelligence",
            "tags": ["Python", "Machine Learning", "Power BI", "Statistical Analysis"],
            "summary": "Comprehensive analysis of bike sharing patterns to optimize fleet management and predict demand fluctuations.",
            "problem": "City bike sharing system needed to optimize bike distribution and predict peak demand periods to improve service availability and reduce operational costs.",
            "solution": "Built predictive models using historical usage data, weather patterns, and seasonal trends. Created interactive dashboards for real-time demand monitoring.",
            "impact": "Improved bike availability by 35% during peak hours and reduced redistribution costs by 22%",
            "demo_link": "https://public.tableau.com/bike-sharing-demo",
            "github_link": "https://github.com/satyammourya/bike-sharing-analysis",
            "case_study_link": "/case-studies/bike-sharing-analysis.pdf",
            "images": [
                "https://images.unsplash.com/photo-1558618666-fbd6c327ab7b?w=800&h=600&fit=crop",
                "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=800&h=600&fit=crop"
            ],
            "details": {
                "duration": "3 months",
                "team_size": "Solo project",
                "technologies": ["Python", "Pandas", "Scikit-learn", "Power BI", "SQL"],
                "key_insights": [
                    "Weather conditions impact bike usage by up to 40%",
                    "Weekend patterns differ significantly from weekday usage",
                    "Rush hour demand creates 3x higher usage spikes"
                ]
            },
            "featured": True,
            "order": 1,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        },
        {
            "id": "crime-analysis-prediction",
            "title": "Crime Log Analysis & Prediction",
            "subtitle": "Public Safety Analytics",
            "tags": ["Python", "Machine Learning", "Data Visualization", "Statistical Analysis"],
            "summary": "Advanced analytics on crime patterns to predict high-risk areas and optimize police patrol schedules.",
            "problem": "Police department needed data-driven insights to allocate resources efficiently and predict crime hotspots for preventive measures.",
            "solution": "Developed machine learning models to analyze historical crime data, identify patterns, and predict future incidents by location and time.",
            "impact": "Helped reduce crime rates by 18% in targeted areas and improved response time by 25%",
            "demo_link": "https://crime-analytics-demo.herokuapp.com",
            "github_link": "https://github.com/satyammourya/crime-prediction",
            "case_study_link": "/case-studies/crime-analysis.pdf",
            "images": [
                "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&h=600&fit=crop",
                "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=800&h=600&fit=crop"
            ],
            "details": {
                "duration": "4 months",
                "team_size": "2 members",
                "technologies": ["Python", "Scikit-learn", "Folium", "Tableau", "PostgreSQL"],
                "key_insights": [
                    "Property crimes peak during holiday seasons",
                    "Weather patterns correlate with certain crime types",
                    "Socioeconomic factors influence crime distribution"
                ]
            },
            "featured": True,
            "order": 2,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        },
        {
            "id": "sales-dashboard-powerbi",
            "title": "Executive Sales Dashboard",
            "subtitle": "Business Intelligence & KPI Tracking",
            "tags": ["Power BI", "SQL", "DAX", "ETL"],
            "summary": "Comprehensive sales performance dashboard providing real-time insights for executive decision-making.",
            "problem": "Sales team lacked unified view of performance metrics across multiple channels and regions, leading to delayed strategic decisions.",
            "solution": "Built interactive Power BI dashboard with automated data refresh, KPI tracking, and drill-down capabilities for detailed analysis.",
            "impact": "Reduced report generation time by 75% and improved sales forecasting accuracy by 30%",
            "demo_link": "https://app.powerbi.com/sales-dashboard-demo",
            "github_link": "https://github.com/satyammourya/sales-dashboard",
            "case_study_link": "/case-studies/sales-dashboard.pdf",
            "images": [
                "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
                "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop"
            ],
            "details": {
                "duration": "2 months",
                "team_size": "3 members",
                "technologies": ["Power BI", "SQL Server", "DAX", "Power Query"],
                "key_insights": [
                    "Q4 consistently shows 40% higher sales volumes",
                    "Online channels outperform retail by 25%",
                    "Customer retention improved with personalized campaigns"
                ]
            },
            "featured": True,
            "order": 3,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        },
        {
            "id": "customer-churn-analysis",
            "title": "Customer Churn Prediction Model",
            "subtitle": "Retention Analytics & Machine Learning",
            "tags": ["Python", "Machine Learning", "Tableau", "Statistical Analysis"],
            "summary": "Predictive model to identify customers at risk of churning and recommend retention strategies.",
            "problem": "Telecom company experiencing 25% annual churn rate needed to identify at-risk customers early to implement retention strategies.",
            "solution": "Developed ML classification models using customer behavior data, created risk scoring system, and built monitoring dashboard.",
            "impact": "Reduced churn rate by 12% and increased customer lifetime value by $2.3M annually",
            "demo_link": "https://churn-prediction-demo.streamlit.app",
            "github_link": "https://github.com/satyammourya/churn-prediction",
            "case_study_link": "/case-studies/churn-analysis.pdf",
            "images": [
                "https://images.unsplash.com/photo-1553484771-371a605b060b?w=800&h=600&fit=crop",
                "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=600&fit=crop"
            ],
            "details": {
                "duration": "5 months",
                "team_size": "4 members",
                "technologies": ["Python", "Random Forest", "XGBoost", "Tableau", "MySQL"],
                "key_insights": [
                    "Support ticket frequency is strongest churn predictor",
                    "Contract length significantly impacts retention",
                    "Personalized offers improve retention by 35%"
                ]
            },
            "featured": True,
            "order": 4,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        }
    ]
    
    await db.projects.delete_many({})
    await db.projects.insert_many(projects_data)
    print("✅ Projects seeded")

async def seed_testimonials():
    """Seed testimonials data"""
    testimonials_data = [
        {
            "name": "Priya Sharma",
            "role": "Senior Manager, Oitoims",
            "content": "Satyam's analytical skills and attention to detail have been instrumental in transforming our data processes. His Power BI dashboards provide clear, actionable insights that drive our strategic decisions.",
            "avatar": "https://images.unsplash.com/photo-1494790108755-2616b612b766?w=150&h=150&fit=crop&crop=face",
            "order": 1,
            "active": True,
            "created_at": datetime.utcnow()
        },
        {
            "name": "Rajesh Kumar",
            "role": "Data Team Lead, Storeking",
            "content": "Working with Satyam was exceptional. He has a unique ability to translate complex data into meaningful business insights. His technical expertise in Python and BI tools is outstanding.",
            "avatar": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
            "order": 2,
            "active": True,
            "created_at": datetime.utcnow()
        }
    ]
    
    await db.testimonials.delete_many({})
    await db.testimonials.insert_many(testimonials_data)
    print("✅ Testimonials seeded")

async def seed_blog_posts():
    """Seed blog posts data"""
    blog_posts_data = [
        {
            "id": "data-cleaning-sql",
            "title": "Mastering Data Cleaning Techniques in SQL",
            "excerpt": "Essential SQL techniques for handling messy data and ensuring data quality in your analytics pipeline.",
            "content": "# Mastering Data Cleaning Techniques in SQL\n\nData cleaning is one of the most critical steps in any data analysis project...",
            "date": datetime(2024, 12, 15),
            "read_time": "8 min read",
            "tags": ["SQL", "Data Cleaning", "Best Practices"],
            "image": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
            "published": True,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        },
        {
            "id": "powerbi-performance",
            "title": "Optimizing Power BI Dashboard Performance",
            "excerpt": "Proven strategies to improve Power BI dashboard load times and enhance user experience.",
            "content": "# Optimizing Power BI Dashboard Performance\n\nSlow-loading dashboards can kill user engagement...",
            "date": datetime(2024, 12, 8),
            "read_time": "6 min read",
            "tags": ["Power BI", "Performance", "Dashboard Design"],
            "image": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
            "published": True,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        },
        {
            "id": "python-automation",
            "title": "Automating Data Reports with Python",
            "excerpt": "How to build automated reporting systems that save hours of manual work every week.",
            "content": "# Automating Data Reports with Python\n\nManual reporting is time-consuming and error-prone...",
            "date": datetime(2024, 11, 28),
            "read_time": "10 min read",
            "tags": ["Python", "Automation", "Reporting"],
            "image": "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&h=400&fit=crop",
            "published": True,
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow()
        }
    ]
    
    await db.blog_posts.delete_many({})
    await db.blog_posts.insert_many(blog_posts_data)
    print("✅ Blog posts seeded")

async def main():
    """Main seeding function"""
    print("🌱 Starting database seeding...")
    
    try:
        await seed_personal_info()
        await seed_skills()
        await seed_experience()
        await seed_education()
        await seed_projects()
        await seed_testimonials()
        await seed_blog_posts()
        
        print("🎉 Database seeding completed successfully!")
        
    except Exception as e:
        print(f"❌ Error during seeding: {e}")
    finally:
        client.close()

if __name__ == "__main__":
    asyncio.run(main())