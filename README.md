
# Sriha: Your AI Co-Teacher

**Live Demo:** [Link to your deployed app] &nbsp;&nbsp;&nbsp; **Portfolio:** [Link to your portfolio]

---

## Project Summary

**Sriha** is a full-stack, AI-powered web application designed to act as a co-teacher, empowering educators by automating and enhancing classroom activities. Accessed through a simple, voice-first interface, Sriha drastically reduces teacher workload by generating hyperlocal teaching content, differentiated learning materials, visual aids, and lesson plans. The project demonstrates the power of modern generative AI (Google's Gemini models) integrated into a responsive and intuitive user experience built with Next.js and React.

---

## Key Features

This project showcases a suite of powerful, AI-driven tools:

*   **Hyperlocal Content Generator:** Creates culturally relevant stories in various local languages from a simple voice or text prompt.
*   **Differentiated Worksheet Generator:** A teacher can upload a photo of a textbook page, and the AI generates three tiered worksheets (easy, intermediate, advanced) based on the content.
*   **Knowledge Assistant:** A real-time conversational AI that answers student questions with simple, age-appropriate explanations and analogies, complete with text-to-speech audio.
*   **Visual Aid Generator:** Generates high-quality, blackboard-friendly images and sketches from text prompts to help explain concepts visually.
*   **"Ask Later" Asynchronous Queue:** Enables teachers to capture student questions during class and receive comprehensive, multi-modal answers (text, image, and audio) later.
*   **Auto Lesson Planner:** Generates a structured, level-wise lesson plan from a weekly syllabus provided by the teacher.
*   **Learning Games Arcade:** A suite of interactive games (Math Quiz, Word Scramble, Memory Match) with adaptive difficulty to make learning fun and engaging.

---

## Technology Stack & Architecture

Sriha is built on a modern, robust, and scalable technology stack, demonstrating expertise in full-stack development and AI integration.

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

*   **Platform:**
    *   **Firebase App Hosting:** Deployed for scalable, secure, and reliable hosting.

---

This project was developed by directing an AI coding partner, focusing on high-level architecture, feature definition, prompt engineering, and code review to build a production-quality application efficiently.
