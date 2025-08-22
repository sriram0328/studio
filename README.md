# Sahayak.AI: Your AI Co-Teacher

**Live Demo:** [Link to your deployed app] &nbsp;&nbsp;&nbsp; **Portfolio:** [Link to your portfolio]

---

## 1. Project Summary

**Sahayak.AI** is a full-stack, AI-powered web application designed to act as a co-teacher, empowering educators by automating and enhancing classroom activities. Accessed through a simple, voice-first interface, Sahayak.AI drastically reduces teacher workload by generating hyperlocal teaching content, differentiated learning materials, visual aids, and lesson plans. The project demonstrates the power of modern generative AI (Google's Gemini models) integrated into a responsive and intuitive user experience built with Next.js and React.

---

## 2. Key Features

This project showcases a suite of powerful, AI-driven tools:

*   **Hyperlocal Content Generator:** Creates culturally relevant stories in various local languages from a simple voice or text prompt.
*   **Differentiated Worksheet Generator:** A teacher can upload a photo of a textbook page, and the AI generates three tiered worksheets (easy, intermediate, advanced) based on the content.
*   **Knowledge Assistant:** A real-time conversational AI that answers student questions with simple, age-appropriate explanations and analogies, complete with text-to-speech audio.
*   **Visual Aid Generator:** Generates high-quality, blackboard-friendly images and sketches from text prompts to help explain concepts visually.
*   **"Ask Later" Asynchronous Queue:** Enables teachers to capture student questions during class and receive comprehensive, multi-modal answers (text, image, and audio) later.
*   **Auto Lesson Planner:** Generates a structured, level-wise lesson plan from a weekly syllabus provided by the teacher.
*   **Learning Games Arcade:** A suite of interactive games (Math Quiz, Word Scramble, Memory Match) with adaptive difficulty to make learning fun and engaging.

---

## 3. Technology Stack & Architecture

Sahayak.AI is built on a modern, robust, and scalable technology stack, demonstrating expertise in full-stack development and AI integration. For a detailed diagram and data flow, please see the [**Architecture Overview**](./ARCHITECTURE.md).

*   **Frontend:**
    *   **Next.js & React:** Utilized the App Router for server-rendered pages, ensuring optimal performance and a fast user experience, especially on low-power devices.
    *   **TypeScript:** Ensured type safety and maintainability across the project.
    *   **Tailwind CSS & ShadCN UI:** Created a professional, responsive, and accessible user interface with a modern design system.

*   **Backend & AI Integration:**
    *   **Firebase Genkit:** Orchestrated all backend AI logic. Genkit was used to define complex, multi-step "flows" that chain together calls to various AI models.
    *   **Google AI (Gemini Models):**
        *   **Gemini 1.5 Flash:** For all text generation, summarization, and conversational AI tasks.
        *   **Gemini Pro Vision:** To analyze the content of uploaded textbook images.
        *   **Gemini Image & Audio Models:** For generating visual aids, illustrations for stories, and text-to-speech functionality.

*   **Deployment:**
    *   **Vercel:** The application is hosted on Vercel, which provides a seamless environment for deploying Next.js applications, including serverless functions for the backend logic.

---

## 4. Development Process: An AI Collaboration

This project was developed by directing an AI coding partner (Google's Project IDX). This innovative, collaborative approach involved:
1.  **High-Level Direction:** Defining the project concept, core features, and user experience.
2.  **Iterative Prompting:** Translating requirements into specific, actionable prompts for the AI to generate code.
3.  **Real-time Review & Refinement:** Testing the generated features, identifying issues (like bugs, responsiveness problems, or usability gaps), and providing corrective feedback to the AI for immediate iteration.

This methodology demonstrates a modern workflow, focusing human creativity on architecture and user-centric design while leveraging AI for efficient, high-quality code implementation.
