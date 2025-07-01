# Sriha: Your AI Co-Teacher

This document outlines the project proposal for Sriha.

## 1. Brief about the idea

Sriha is an AI-powered teaching partner designed to assist educators, particularly in diverse and multilingual environments. It provides tools to generate culturally relevant content, create differentiated learning materials, and offer real-time assistance, thereby reducing teacher workload and enhancing the learning experience for students.

---

## 2. Opportunities

### How different is it from any of the other existing ideas?

While many AI education tools exist, Sriha focuses specifically on the challenges of hyperlocal and under-resourced classrooms. Its emphasis on local languages, cultural context, and accessibility from basic inputs (like a photo of a textbook) sets it apart. It operates as a voice-first co-teacher, creating a more natural and interactive experience.

### How will it be able to solve the problem?

It addresses the lack of customized, culturally relevant teaching materials and the difficulty of catering to diverse learning levels within a single classroom. By automating time-consuming tasks, it frees up teachers to focus more on direct student interaction.

### USP of the proposed solution

The unique selling proposition is its suite of tools designed for immediate, practical classroom application with minimal technical overhead for the teacher. The combination of voice input, image-to-worksheet generation, and hyperlocal content in a single platform is its key differentiator.

---

## 3. List of features offered by the solution

- **Hyperlocal Content Generator**: Generate culturally relevant stories and content in local languages.
- **Differentiated Worksheets from Image**: Generate tiered worksheets from a photo of a textbook page.
- **Knowledge Assistant in Local Language**: Answer student questions with simple explanations and analogies.
- **Visual Aid Generator**: Generate blackboard-friendly SVG sketches from text prompts.
- **Audio Reading Assessment**: Assess student reading fluency by comparing their voice input to a script.
- **Auto Lesson Planner**: Generate time-structured lesson plans from a weekly syllabus.
- **Gamified Learning Mini-App**: Host interactive learning games based on generated content.

---

## 4. Process flow diagram or use-case diagram

Here is a text-based process flow for the "Differentiated Worksheets" feature:

```
[Teacher] -> Opens Sriha App
    |
    +-> Selects "Differentiated Worksheets" feature (or uses voice command: "Hey Sriha, open worksheets")
    |
    +-> Takes a photo of a textbook page with their device
    |
    +-> Uploads the photo
    |
    +-> [Sriha Backend (Genkit & Gemini)]
    |      |
    |      +-> Receives image and analyzes its content.
    |      |
    |      +-> Generates three levels of worksheets (Easy, Intermediate, Advanced).
    |      |
    |      +-> Sends worksheets back to the app.
    |
    +-> [Teacher] -> Receives and can view/print/share the three worksheets.
```

---

## 5. Technologies to be used in the solution

- **Frontend**: Next.js, React, TypeScript
- **Styling**: Tailwind CSS, ShadCN UI
- **Generative AI**: Firebase Genkit with Google's Gemini models (including TTS)
- **Hosting**: Firebase App Hosting

---

## 6. Architecture diagram of the proposed solution

A high-level overview of the architecture:

```
+----------------+      +---------------------+      +------------------------+
|   User's       | ---->|  Firebase App       | ---->|   Genkit Flows         |
|   Device       |      |  Hosting (Next.js)  |      |   (Server Actions)     |
| (Browser)      |      |                     |      |                        |
+----------------+      +---------------------+      +-----------+------------+
                                                            |
                                                            |
                                                            v
                                                     +------------------------+
                                                     |   Google AI (Gemini)   |
                                                     |                        |
                                                     +------------------------+
```

1.  **User's Device**: The teacher interacts with the Next.js application in their browser, using voice or touch.
2.  **Firebase App Hosting**: Hosts the static assets and server-side logic of the Next.js application.
3.  **Genkit Flows**: Server Actions in the Next.js app invoke Genkit flows for AI functionality.
4.  **Google AI (Gemini)**: The Genkit flows make calls to the Gemini models to perform tasks like content generation, image analysis, and text-to-speech.

---

## 7. Wireframes/Mock diagrams of the proposed solution (optional)

Here are text-based wireframe descriptions for key screens:

### a. Dashboard Screen

-   **Header**: "Sriha" logo and a welcoming title. A persistent microphone icon for voice commands.
-   **Welcome Message**: A friendly greeting, e.g., "Welcome, I'm Sriha! How can I help you today?"
-   **Feature Grid**: A 2x3 grid of large, clickable cards.
    -   Each card represents a core feature (e.g., "Hyperlocal Content," "Worksheets," "Knowledge Assistant").
    -   Each card contains:
        -   An icon (e.g., a book for content, a grid for worksheets).
        -   A clear title.
        -   A brief, one-sentence description.
        -   A call-to-action link, like "Create Story ->".

### b. Worksheet Generator Screen

-   **Layout**: A two-column interface.
-   **Left Column (Input Card)**:
    -   **Title**: "Differentiated Worksheets".
    -   **Instructions**: "Upload a photo of a textbook page to begin."
    -   **File Input**: A large, dashed-border dropzone or a simple "Upload Photo" button.
    -   **Generate Button**: A primary button, "Generate Worksheets," that becomes active after a file is selected.
-   **Right Column (Output Area)**:
    -   **Initial State**: A placeholder message: "Your generated worksheets will appear here."
    -   **Loading State**: After clicking "Generate," this area shows a loading spinner and text like "Analyzing page and creating worksheets..."
    -   **Result State**: Displays three collapsible accordion tabs: "Beginner," "Intermediate," and "Advanced." Each tab can be expanded to view the text of the corresponding worksheet. A "Download All" button appears at the top.

### c. Knowledge Assistant Screen

-   **Layout**: A classic chat interface.
-   **Header**: "Knowledge Assistant".
-   **Chat Window**: The main area, showing a scrollable history of the conversation.
    -   User's questions appear in bubbles on the right.
    -   The AI's answers appear in bubbles on the left, perhaps with a small bot icon. The answer is also read aloud.
-   **Input Bar (at the bottom)**:
    -   A text input field with the placeholder, "Ask a question..."
    -   A microphone icon for voice input.
    -   A "Send" button.
