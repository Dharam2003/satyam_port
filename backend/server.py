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
