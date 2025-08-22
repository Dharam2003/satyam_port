from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional, Dict, Any
import uuid
from datetime import datetime
from bson import ObjectId


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI(title="Data Analyst Portfolio API", version="1.0.0")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Custom ObjectId handler
class PyObjectId(ObjectId):
    @classmethod
    def __get_validators__(cls):
        yield cls.validate

    @classmethod
    def validate(cls, v):
        if not ObjectId.is_valid(v):
            raise ValueError("Invalid ObjectId")
        return ObjectId(v)

    @classmethod
    def __modify_schema__(cls, field_schema):
        field_schema.update(type="string")

# Pydantic Models
class PersonalInfo(BaseModel):
    name: str
    title: str
    email: EmailStr
    phone: str
    location: str
    linkedin: str
    github: str
    summary: str
    created_at: Optional[datetime] = Field(default_factory=datetime.utcnow)
    updated_at: Optional[datetime] = Field(default_factory=datetime.utcnow)

class SkillCategory(BaseModel):
    category: str
    skills: List[str]
    order: int = 1
    created_at: Optional[datetime] = Field(default_factory=datetime.utcnow)

class Experience(BaseModel):
    title: str
    company: str
    period: str
    responsibilities: List[str]
    order: int = 1
    created_at: Optional[datetime] = Field(default_factory=datetime.utcnow)

class Education(BaseModel):
    degree: str
    field: str
    institution: str
    period: str
    order: int = 1
    created_at: Optional[datetime] = Field(default_factory=datetime.utcnow)

class ProjectDetails(BaseModel):
    duration: str
    team_size: str
    technologies: List[str]
    key_insights: List[str]

class Project(BaseModel):
    id: str  # URL slug
    title: str
    subtitle: str
    tags: List[str]
    summary: str
    problem: str
    solution: str
    impact: str
    demo_link: str
    github_link: str
    case_study_link: str
    images: List[str]
    details: ProjectDetails
    featured: bool = False
    order: int = 1
    created_at: Optional[datetime] = Field(default_factory=datetime.utcnow)
    updated_at: Optional[datetime] = Field(default_factory=datetime.utcnow)

class BlogPost(BaseModel):
    id: str  # URL slug
    title: str
    excerpt: str
    content: str
    date: datetime
    read_time: str
    tags: List[str]
    image: str
    published: bool = True
    created_at: Optional[datetime] = Field(default_factory=datetime.utcnow)
    updated_at: Optional[datetime] = Field(default_factory=datetime.utcnow)

class Testimonial(BaseModel):
    name: str
    role: str
    content: str
    avatar: str
    order: int = 1
    active: bool = True
    created_at: Optional[datetime] = Field(default_factory=datetime.utcnow)

class ContactMessage(BaseModel):
    name: str
    email: EmailStr
    subject: str
    message: str
    status: str = "unread"
    created_at: Optional[datetime] = Field(default_factory=datetime.utcnow)

class ContactMessageCreate(BaseModel):
    name: str
    email: EmailStr
    subject: str
    message: str

# API Routes

# Personal Information Routes
@api_router.get("/personal-info", response_model=PersonalInfo)
async def get_personal_info():
    personal_info = await db.personal_info.find_one()
    if not personal_info:
        raise HTTPException(status_code=404, detail="Personal information not found")
    personal_info["_id"] = str(personal_info["_id"])
    return PersonalInfo(**personal_info)

@api_router.put("/personal-info", response_model=PersonalInfo)
async def update_personal_info(info: PersonalInfo):
    info.updated_at = datetime.utcnow()
    result = await db.personal_info.update_one(
        {}, {"$set": info.dict()}, upsert=True
    )
    return info

# Skills Routes
@api_router.get("/skills")
async def get_skills():
    skills = await db.skills.find().sort("order", 1).to_list(1000)
    skills_dict = {}
    for skill in skills:
        skills_dict[skill["category"]] = skill["skills"]
    return skills_dict

@api_router.post("/skills", response_model=SkillCategory)
async def create_skill_category(skill: SkillCategory):
    result = await db.skills.insert_one(skill.dict())
    return skill

# Experience Routes
@api_router.get("/experience", response_model=List[Experience])
async def get_experience():
    experience = await db.experience.find().sort("order", 1).to_list(1000)
    return [Experience(**exp) for exp in experience]

@api_router.post("/experience", response_model=Experience)
async def create_experience(exp: Experience):
    result = await db.experience.insert_one(exp.dict())
    return exp

# Education Routes
@api_router.get("/education", response_model=List[Education])
async def get_education():
    education = await db.education.find().sort("order", 1).to_list(1000)
    return [Education(**edu) for edu in education]

@api_router.post("/education", response_model=Education)
async def create_education(edu: Education):
    result = await db.education.insert_one(edu.dict())
    return edu

# Projects Routes
@api_router.get("/projects", response_model=List[Project])
async def get_projects(tag: Optional[str] = None):
    filter_query = {}
    if tag and tag != "All":
        filter_query["tags"] = {"$in": [tag]}
    
    projects = await db.projects.find(filter_query).sort("order", 1).to_list(1000)
    return [Project(**project) for project in projects]

@api_router.get("/projects/featured", response_model=List[Project])
async def get_featured_projects():
    projects = await db.projects.find({"featured": True}).sort("order", 1).to_list(1000)
    return [Project(**project) for project in projects]

@api_router.get("/projects/{project_id}", response_model=Project)
async def get_project(project_id: str):
    project = await db.projects.find_one({"id": project_id})
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    return Project(**project)

@api_router.post("/projects", response_model=Project)
async def create_project(project: Project):
    result = await db.projects.insert_one(project.dict())
    return project

# Blog Routes
@api_router.get("/blog", response_model=List[BlogPost])
async def get_blog_posts():
    posts = await db.blog_posts.find({"published": True}).sort("date", -1).to_list(1000)
    return [BlogPost(**post) for post in posts]

@api_router.get("/blog/{post_id}", response_model=BlogPost)
async def get_blog_post(post_id: str):
    post = await db.blog_posts.find_one({"id": post_id, "published": True})
    if not post:
        raise HTTPException(status_code=404, detail="Blog post not found")
    return BlogPost(**post)

@api_router.post("/blog", response_model=BlogPost)
async def create_blog_post(post: BlogPost):
    result = await db.blog_posts.insert_one(post.dict())
    return post

# Testimonials Routes
@api_router.get("/testimonials", response_model=List[Testimonial])
async def get_testimonials():
    testimonials = await db.testimonials.find({"active": True}).sort("order", 1).to_list(1000)
    return [Testimonial(**testimonial) for testimonial in testimonials]

@api_router.post("/testimonials", response_model=Testimonial)
async def create_testimonial(testimonial: Testimonial):
    result = await db.testimonials.insert_one(testimonial.dict())
    return testimonial

# Contact Routes
@api_router.post("/contact")
async def submit_contact_form(message: ContactMessageCreate):
    contact_message = ContactMessage(**message.dict())
    result = await db.contact_messages.insert_one(contact_message.dict())
    
    # TODO: Add email notification logic here
    # send_email_notification(contact_message)
    
    return {"message": "Contact form submitted successfully", "status": "success"}

@api_router.get("/contact/messages", response_model=List[ContactMessage])
async def get_contact_messages():
    messages = await db.contact_messages.find().sort("created_at", -1).to_list(1000)
    return [ContactMessage(**msg) for msg in messages]

# Health check endpoint
@api_router.get("/")
async def root():
    return {"message": "Data Analyst Portfolio API", "status": "healthy"}

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
