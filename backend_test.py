#!/usr/bin/env python3
"""
Comprehensive Backend API Test Suite for Data Analyst Portfolio
Tests all API endpoints with proper error handling and validation
"""

import requests
import json
import sys
import os
from datetime import datetime
from typing import Dict, Any, List

# Get backend URL from frontend .env file
def get_backend_url():
    env_path = "/app/frontend/.env"
    try:
        with open(env_path, 'r') as f:
            for line in f:
                if line.startswith('REACT_APP_BACKEND_URL='):
                    return line.split('=', 1)[1].strip()
    except FileNotFoundError:
        print(f"❌ Frontend .env file not found at {env_path}")
        return None
    return None

class PortfolioAPITester:
    def __init__(self):
        self.base_url = get_backend_url()
        if not self.base_url:
            print("❌ Could not get backend URL from frontend/.env")
            sys.exit(1)
        
        self.api_url = f"{self.base_url}/api"
        self.session = requests.Session()
        self.session.headers.update({
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        })
        
        self.test_results = {
            'passed': 0,
            'failed': 0,
            'errors': []
        }
        
        print(f"🚀 Testing Portfolio API at: {self.api_url}")
        print("=" * 60)

    def log_result(self, test_name: str, success: bool, message: str = ""):
        if success:
            self.test_results['passed'] += 1
            print(f"✅ {test_name}")
            if message:
                print(f"   {message}")
        else:
            self.test_results['failed'] += 1
            self.test_results['errors'].append(f"{test_name}: {message}")
            print(f"❌ {test_name}")
            print(f"   {message}")

    def test_health_check(self):
        """Test API health check endpoint"""
        try:
            response = self.session.get(f"{self.api_url}/")
            
            if response.status_code == 200:
                data = response.json()
                if "message" in data and "status" in data:
                    self.log_result("Health Check", True, f"Status: {data.get('status')}")
                else:
                    self.log_result("Health Check", False, "Missing required fields in response")
            else:
                self.log_result("Health Check", False, f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_result("Health Check", False, f"Request failed: {str(e)}")

    def test_personal_info(self):
        """Test personal information API"""
        try:
            response = self.session.get(f"{self.api_url}/personal-info")
            
            if response.status_code == 200:
                data = response.json()
                required_fields = ['name', 'title', 'email', 'phone', 'location', 'linkedin', 'github', 'summary']
                missing_fields = [field for field in required_fields if field not in data]
                
                if not missing_fields:
                    self.log_result("Personal Info API", True, f"All required fields present")
                else:
                    self.log_result("Personal Info API", False, f"Missing fields: {missing_fields}")
            else:
                self.log_result("Personal Info API", False, f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_result("Personal Info API", False, f"Request failed: {str(e)}")

    def test_skills_api(self):
        """Test skills API"""
        try:
            response = self.session.get(f"{self.api_url}/skills")
            
            if response.status_code == 200:
                data = response.json()
                expected_categories = ['Programming', 'Data Visualization', 'Databases', 'Analytics', 'Tools', 'Other']
                
                if isinstance(data, dict):
                    found_categories = list(data.keys())
                    self.log_result("Skills API", True, f"Categories found: {found_categories}")
                else:
                    self.log_result("Skills API", False, "Response is not a dictionary")
            else:
                self.log_result("Skills API", False, f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_result("Skills API", False, f"Request failed: {str(e)}")

    def test_experience_api(self):
        """Test experience API"""
        try:
            response = self.session.get(f"{self.api_url}/experience")
            
            if response.status_code == 200:
                data = response.json()
                
                if isinstance(data, list):
                    if data:  # If there are experience entries
                        required_fields = ['title', 'company', 'period', 'responsibilities']
                        first_entry = data[0]
                        missing_fields = [field for field in required_fields if field not in first_entry]
                        
                        if not missing_fields:
                            self.log_result("Experience API", True, f"Found {len(data)} experience entries")
                        else:
                            self.log_result("Experience API", False, f"Missing fields in first entry: {missing_fields}")
                    else:
                        self.log_result("Experience API", True, "No experience entries found (empty list)")
                else:
                    self.log_result("Experience API", False, "Response is not a list")
            else:
                self.log_result("Experience API", False, f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_result("Experience API", False, f"Request failed: {str(e)}")

    def test_education_api(self):
        """Test education API"""
        try:
            response = self.session.get(f"{self.api_url}/education")
            
            if response.status_code == 200:
                data = response.json()
                
                if isinstance(data, list):
                    if data:  # If there are education entries
                        required_fields = ['degree', 'field', 'institution', 'period']
                        first_entry = data[0]
                        missing_fields = [field for field in required_fields if field not in first_entry]
                        
                        if not missing_fields:
                            self.log_result("Education API", True, f"Found {len(data)} education entries")
                        else:
                            self.log_result("Education API", False, f"Missing fields in first entry: {missing_fields}")
                    else:
                        self.log_result("Education API", True, "No education entries found (empty list)")
                else:
                    self.log_result("Education API", False, "Response is not a list")
            else:
                self.log_result("Education API", False, f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_result("Education API", False, f"Request failed: {str(e)}")

    def test_projects_api(self):
        """Test projects API endpoints"""
        # Test all projects
        try:
            response = self.session.get(f"{self.api_url}/projects")
            
            if response.status_code == 200:
                data = response.json()
                
                if isinstance(data, list):
                    self.log_result("Projects API (All)", True, f"Found {len(data)} projects")
                    
                    # Store project IDs for individual testing
                    project_ids = [project.get('id') for project in data if project.get('id')]
                    
                    # Test individual project endpoint if projects exist
                    if project_ids:
                        self.test_individual_project(project_ids[0])
                    
                else:
                    self.log_result("Projects API (All)", False, "Response is not a list")
            else:
                self.log_result("Projects API (All)", False, f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_result("Projects API (All)", False, f"Request failed: {str(e)}")

        # Test featured projects
        try:
            response = self.session.get(f"{self.api_url}/projects/featured")
            
            if response.status_code == 200:
                data = response.json()
                
                if isinstance(data, list):
                    self.log_result("Projects API (Featured)", True, f"Found {len(data)} featured projects")
                else:
                    self.log_result("Projects API (Featured)", False, "Response is not a list")
            else:
                self.log_result("Projects API (Featured)", False, f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_result("Projects API (Featured)", False, f"Request failed: {str(e)}")

        # Test projects with tag filter
        try:
            response = self.session.get(f"{self.api_url}/projects?tag=Python")
            
            if response.status_code == 200:
                data = response.json()
                
                if isinstance(data, list):
                    self.log_result("Projects API (Tag Filter)", True, f"Found {len(data)} Python projects")
                else:
                    self.log_result("Projects API (Tag Filter)", False, "Response is not a list")
            else:
                self.log_result("Projects API (Tag Filter)", False, f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_result("Projects API (Tag Filter)", False, f"Request failed: {str(e)}")

    def test_individual_project(self, project_id: str):
        """Test individual project endpoint"""
        try:
            response = self.session.get(f"{self.api_url}/projects/{project_id}")
            
            if response.status_code == 200:
                data = response.json()
                required_fields = ['id', 'title', 'subtitle', 'tags', 'summary', 'problem', 'solution', 'impact']
                missing_fields = [field for field in required_fields if field not in data]
                
                if not missing_fields:
                    self.log_result("Individual Project API", True, f"Project {project_id} retrieved successfully")
                else:
                    self.log_result("Individual Project API", False, f"Missing fields: {missing_fields}")
            else:
                self.log_result("Individual Project API", False, f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_result("Individual Project API", False, f"Request failed: {str(e)}")

    def test_blog_api(self):
        """Test blog API endpoints"""
        # Test all blog posts
        try:
            response = self.session.get(f"{self.api_url}/blog")
            
            if response.status_code == 200:
                data = response.json()
                
                if isinstance(data, list):
                    self.log_result("Blog API (All Posts)", True, f"Found {len(data)} blog posts")
                    
                    # Store post IDs for individual testing
                    post_ids = [post.get('id') for post in data if post.get('id')]
                    
                    # Test individual post endpoint if posts exist
                    if post_ids:
                        self.test_individual_blog_post(post_ids[0])
                    
                else:
                    self.log_result("Blog API (All Posts)", False, "Response is not a list")
            else:
                self.log_result("Blog API (All Posts)", False, f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_result("Blog API (All Posts)", False, f"Request failed: {str(e)}")

    def test_individual_blog_post(self, post_id: str):
        """Test individual blog post endpoint"""
        try:
            response = self.session.get(f"{self.api_url}/blog/{post_id}")
            
            if response.status_code == 200:
                data = response.json()
                required_fields = ['id', 'title', 'excerpt', 'content', 'date', 'read_time', 'tags']
                missing_fields = [field for field in required_fields if field not in data]
                
                if not missing_fields:
                    self.log_result("Individual Blog Post API", True, f"Post {post_id} retrieved successfully")
                else:
                    self.log_result("Individual Blog Post API", False, f"Missing fields: {missing_fields}")
            else:
                self.log_result("Individual Blog Post API", False, f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_result("Individual Blog Post API", False, f"Request failed: {str(e)}")

    def test_testimonials_api(self):
        """Test testimonials API"""
        try:
            response = self.session.get(f"{self.api_url}/testimonials")
            
            if response.status_code == 200:
                data = response.json()
                
                if isinstance(data, list):
                    self.log_result("Testimonials API", True, f"Found {len(data)} active testimonials")
                else:
                    self.log_result("Testimonials API", False, "Response is not a list")
            else:
                self.log_result("Testimonials API", False, f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_result("Testimonials API", False, f"Request failed: {str(e)}")

    def test_contact_form_api(self):
        """Test contact form submission"""
        test_data = {
            "name": "John Smith",
            "email": "john.smith@example.com",
            "subject": "Portfolio Inquiry",
            "message": "I'm interested in discussing potential data analysis opportunities. Your portfolio showcases impressive work in predictive analytics and data visualization."
        }
        
        try:
            response = self.session.post(f"{self.api_url}/contact", json=test_data)
            
            if response.status_code == 200:
                data = response.json()
                if "message" in data and "status" in data:
                    self.log_result("Contact Form API", True, f"Form submitted successfully")
                else:
                    self.log_result("Contact Form API", False, "Missing required fields in response")
            else:
                self.log_result("Contact Form API", False, f"HTTP {response.status_code}: {response.text}")
                
        except Exception as e:
            self.log_result("Contact Form API", False, f"Request failed: {str(e)}")

    def test_error_handling(self):
        """Test error handling for invalid requests"""
        # Test 404 for non-existent project
        try:
            response = self.session.get(f"{self.api_url}/projects/non-existent-project")
            
            if response.status_code == 404:
                self.log_result("Error Handling (404 Project)", True, "Correctly returned 404 for non-existent project")
            else:
                self.log_result("Error Handling (404 Project)", False, f"Expected 404, got {response.status_code}")
                
        except Exception as e:
            self.log_result("Error Handling (404 Project)", False, f"Request failed: {str(e)}")

        # Test 404 for non-existent blog post
        try:
            response = self.session.get(f"{self.api_url}/blog/non-existent-post")
            
            if response.status_code == 404:
                self.log_result("Error Handling (404 Blog)", True, "Correctly returned 404 for non-existent blog post")
            else:
                self.log_result("Error Handling (404 Blog)", False, f"Expected 404, got {response.status_code}")
                
        except Exception as e:
            self.log_result("Error Handling (404 Blog)", False, f"Request failed: {str(e)}")

        # Test malformed contact form data
        try:
            malformed_data = {
                "name": "Test User",
                "email": "invalid-email",  # Invalid email format
                "subject": "Test",
                "message": "Test message"
            }
            
            response = self.session.post(f"{self.api_url}/contact", json=malformed_data)
            
            if response.status_code == 422:  # Validation error
                self.log_result("Error Handling (Malformed Data)", True, "Correctly returned 422 for invalid email")
            elif response.status_code == 400:  # Bad request
                self.log_result("Error Handling (Malformed Data)", True, "Correctly returned 400 for malformed data")
            else:
                self.log_result("Error Handling (Malformed Data)", False, f"Expected 422 or 400, got {response.status_code}")
                
        except Exception as e:
            self.log_result("Error Handling (Malformed Data)", False, f"Request failed: {str(e)}")

    def run_all_tests(self):
        """Run all API tests"""
        print("Starting comprehensive API testing...\n")
        
        # Core API tests
        self.test_health_check()
        self.test_personal_info()
        self.test_skills_api()
        self.test_experience_api()
        self.test_education_api()
        self.test_projects_api()
        self.test_blog_api()
        self.test_testimonials_api()
        self.test_contact_form_api()
        
        # Error handling tests
        self.test_error_handling()
        
        # Print summary
        print("\n" + "=" * 60)
        print("TEST SUMMARY")
        print("=" * 60)
        print(f"✅ Passed: {self.test_results['passed']}")
        print(f"❌ Failed: {self.test_results['failed']}")
        print(f"📊 Total: {self.test_results['passed'] + self.test_results['failed']}")
        
        if self.test_results['errors']:
            print("\n🔍 FAILED TESTS:")
            for error in self.test_results['errors']:
                print(f"   • {error}")
        
        success_rate = (self.test_results['passed'] / (self.test_results['passed'] + self.test_results['failed'])) * 100
        print(f"\n🎯 Success Rate: {success_rate:.1f}%")
        
        return self.test_results['failed'] == 0

if __name__ == "__main__":
    tester = PortfolioAPITester()
    success = tester.run_all_tests()
    
    if success:
        print("\n🎉 All tests passed! Backend API is working correctly.")
        sys.exit(0)
    else:
        print(f"\n⚠️  {tester.test_results['failed']} test(s) failed. Please check the issues above.")
        sys.exit(1)