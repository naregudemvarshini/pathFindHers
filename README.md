# PathFindHers Guide

Prompt for Lovable AI – PathFindHers Full Website MVP

Project Title:
PathFindHers – AI-Powered Career Guidance for Women Engineers

Role / Instruction for AI

You are an expert full-stack website builder AI.

Generate a fully functional, responsive, modern Single Page Application (SPA) for PathFindHers, an AI-powered career guidance platform designed to help women engineering students discover career paths, analyze skill gaps, and receive AI mentorship.

The website must have:

Modern UI

Elegant purple–pink gradient animated background

Professional typography (Poppins font)

Glassmorphism containers

Smooth transitions

Interactive quizzes

Charts for analysis

Fully responsive mobile + desktop design

Keep the code clean, modular, and maintainable.

Use:

HTML + CSS + JavaScript

Chart.js for charts

LocalStorage for temporary data

Single HTML file (SPA architecture)

No page reloads

Website Pages & Features

1. Homepage

Top Left

Logo + Website Name
PathFindHers

Center

Logo
Title: PathFindHers

Tagline:

AI-powered career guidance for engineers – empowering women to succeed

Description:

A structured, step-by-step roadmap to help women identify their inner strengths, acquire the right skills, and embark on a fulfilling career journey without confusion.

CTA Button

Start My Path

When clicked → Navigate to Name Input Page

2. Name Input Page

Minimal login screen.

Input Field:

Enter your name

Button:

Enter

After clicking:

Show greeting:

Hi {Name}! Let's start your journey.

Navigate to Dashboard

Store name in localStorage

3. Dashboard (Main Interface)

Display three interactive cards

Layout:

Desktop → 3 cards side-by-side
Mobile → stacked cards

Cards:

Card 1 — Discover Myself

Purpose: Personality + Skills Quiz

Description:

Discover your strengths, interests, and technical capabilities.

Click → Opens Personality + Skills Quiz

Card 2 — Reality Check

Purpose: Skill Gap Analyzer

Description:

Evaluate your technical skills and identify gaps required for your dream job.

Click → Opens Skill Assessment

Card 3 — Career Mentor

Purpose: AI Career Guidance

Description:

Get personalized career advice, learning paths, and certifications.

Click → Opens AI Mentor Chat Interface

Discover Myself Quiz

Personality Quiz

10 questions based on RIASEC personality model

Types:

Realistic

Investigative

Artistic

Social

Show one question per slide

Include:

Next button
Previous button
Smooth slide/fade transitions

Skills Selection

User selects 7–8 skills from list

Skills List:

Python

JavaScript / TypeScript

Java

C / C++

SQL & Databases

Cloud Computing

Machine Learning / AI

Web Development

Cybersecurity

Data Analysis

DevOps / CI-CD

Mobile Development

Networking

Embedded Systems

UI/UX Design

Skill Proficiency Selection

For each selected skill ask:

What is your proficiency?

Options:

Beginner
Intermediate
Advanced

Quiz Result Page

Generate 5 suggested career roles dynamically

Examples:

Data Scientist

AI Engineer

Cloud Engineer

Full Stack Developer

Cybersecurity Analyst

DevOps Engineer

Product Manager

Display:

Recommended Roles
User Skills + Proficiency

Also show certifications

Examples:

Python → Infosys Springboard
Cloud → AWS Academy
Data Analysis → Google Data Analytics
ML → Coursera ML specialization

Each role should include:

Role Description
Key Skills
Recommended Certifications

Ensure job suggestions vary based on answers

Reality Check – Skill Gap Analyzer

Step 1 — Select Career Role

User selects from 30 engineering / IT roles

Examples:

Data Scientist

Machine Learning Engineer

AI Engineer

Software Developer

Full Stack Developer

Backend Developer

DevOps Engineer

Cloud Engineer

Cybersecurity Analyst

Data Analyst

UI/UX Designer

Mobile App Developer

Embedded Systems Engineer

Network Engineer

Step 2 — Select Skills to Assess

User selects up to 15 skills

Same skills list from earlier.

Step 3 — Skill Assessment Quiz

For each skill:

15 MCQs

Difficulty:

5 Easy
5 Medium
5 Hard

Display:

One question per slide

Navigation:

Next
Previous
Keyboard support

Store score per skill.

Step 4 — Skill Level Calculation

Based on score determine:

Beginner
Intermediate
Advanced

Step 5 — Skills Gap Analysis

Compare:

User skills vs recommended job skills.

Highlight:

Missing skills
Weak skills

Visualization Dashboard

Use Chart.js

Charts:

Donut Chart → Skill Level Distribution
Bar Chart → Skill Gap Analysis

Show:

Summary Table

Skill | User Level | Required Level | Gap

Actionable Insights

Show suggestions like:

Focus on improving Python and SQL

Recommended learning:

Python Bootcamp
SQL Practice Platforms

Mini-project ideas.

Career Mentor – AI Guidance

Create interactive chat-style AI mentor panel

Capabilities:

Suggest career paths
Recommend skills
Explain job roles
Suggest certifications
Guide interview preparation

Tone:

Professional
Friendly
Encouraging

AI Dynamic Placeholders

Use these placeholders for future API integration:

[API_CALL: getCourses(role="{role}", level="{level}")]
[API_CALL: getCertifications(role="{role}")]
[API_CALL: getJobOpenings(role="{role}", location="{location}")]

AI Output Structure

Each answer should include:

Career suggestion
Required skills
Recommended certifications
Step-by-step learning roadmap
Mini-project ideas

Design Requirements

Background

Animated purple–pink gradient waves

UI Style

Glassmorphism cards:

Blur background

Rounded corners

Soft shadows

Typography

Font:

Poppins

Buttons

Rounded
Hover highlight
Scale animation

Transitions

Smooth slide animations
Fade transitions between questions

Technical Requirements

Architecture:

Single Page Application

Technologies:

HTML
CSS
JavaScript
Chart.js

Storage:

LocalStorage for:

Name
Quiz answers
Skill assessment results

User Flow

Homepage
↓
Click Start My Path
↓
Enter Name
↓
Dashboard

From Dashboard user can choose:

Discover Myself
Reality Check
Career Mentor

MVP Requirements

Must include:

Name login
Multi-step quizzes
Skill gap analysis
Charts
Career suggestions
AI mentor interface
Responsive UI
Modern pink-orange theme
Smooth animations

✅ Output Expected from AI

Generate:

Full index.html

Embedded CSS

Embedded JavaScript

Fully working SPA MVP

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/745ec8ff-3488-4212-b5e7-aec3596fb1fb).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
