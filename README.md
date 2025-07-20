
# Sriha: Your AI Co-Teacher

**Sriha** is an agentic AI co-teacher designed to be a teacher's most reliable partner in the classroom. Accessed through a simple, voice-first interface on a basic smartphone or tablet, Sriha empowers educators by automating the creation of hyperlocal teaching content, differentiated learning materials, and visual aids. Our solution aims to drastically reduce teacher workload and make learning more engaging and effective for every student, regardless of their background or learning pace.

---

## Core Features

*   **Hyperlocal Content Generator:** Generates culturally relevant stories and content in various local languages based on a simple voice or text prompt from the teacher.
*   **Differentiated Worksheets from Image:** Allows teachers to upload a photo of a textbook page and automatically generate tiered worksheets (e.g., easy, intermediate, advanced).
*   **Knowledge Assistant:** A conversational AI that can answer student questions with simple explanations and analogies.
*   **Visual Aid Generator:** Generates simple, blackboard-friendly sketches or stepwise drawing guides from text prompts to help explain concepts visually.
*   **Auto Lesson Planner:** A tool to generate time-structured, level-wise lesson plans from a weekly syllabus provided by the teacher.
*   **"Ask Later" Memory System:** Enables teachers to capture student questions during class and receive AI-generated answers later, ensuring no child's curiosity is overlooked.
*   **Learning Games Arcade:** A suite of interactive games (Math Quiz, Word Scramble, Memory Match) to make learning fun and engaging, with adaptive difficulty levels.

---

## How It Works

The application is designed for simplicity. For example, to generate worksheets:

1.  The teacher selects the "Generate Worksheets" tool.
2.  They are prompted to take or upload a photo of a textbook page.
3.  The system sends the image to a Genkit flow where an AI model analyzes the content.
4.  The AI returns three distinct worksheets (Easy, Intermediate, Advanced).
5.  The teacher can review, print, or share the worksheets directly from the app.

---

## Technology Stack

*   **Frontend:** Next.js with React and TypeScript.
*   **Styling:** Tailwind CSS and ShadCN UI components.
*   **Generative AI:** Firebase Genkit, orchestrating calls to Google's Gemini models (including Gemini Pro Vision for image analysis and Gemini Pro for text).
*   **Backend & Hosting:** Firebase App Hosting for scalable, secure deployment.
