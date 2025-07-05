# Sriha: Your AI Co-Teacher

This document outlines the project proposal for Sriha, an AI-powered teaching partner.

## 1. About The Project

Sriha is an AI-powered teaching partner designed to assist educators, particularly in diverse and multilingual environments. It provides a suite of tools to generate culturally relevant content, create differentiated learning materials, and offer real-time assistance, thereby reducing teacher workload and enhancing the learning experience for students. The entire application is navigable via voice commands, making it highly accessible in a classroom setting.

---

## 2. The Opportunity

### How is it different?

While many AI education tools exist, Sriha focuses specifically on the challenges of hyperlocal and under-resourced classrooms. Its emphasis on local languages, cultural context, and accessibility from basic inputs (like a photo of a textbook or a voice prompt) sets it apart. It operates as a voice-first co-teacher, creating a more natural and interactive experience.

### How does it solve the problem?

It addresses the lack of customized, culturally relevant teaching materials and the difficulty of catering to diverse learning levels within a single classroom. By automating time-consuming tasks, it frees up teachers to focus more on direct student interaction.

### Unique Selling Proposition (USP)

The USP is its suite of tools designed for immediate, practical classroom application with minimal technical overhead for the teacher. The combination of voice input, image-to-worksheet generation, AI-powered illustrations, text-to-speech, and hyperlocal content in a single platform is its key differentiator.

---

## 3. Features

Sriha offers a range of features to empower educators:

- **Hyperlocal Content Generator**: Generate culturally relevant stories in local languages, complete with a unique, AI-generated illustration for each story.
- **Differentiated Worksheets from Image**: Generate three tiers of worksheets (Easy, Intermediate, Advanced) simply by uploading a photo of a textbook page.
- **Knowledge Assistant**: A conversational AI that answers student questions with simple explanations and analogies. The assistant can also read its answers aloud using Text-to-Speech (TTS).
- **Visual Aid Generator**: Generate simple, blackboard-friendly SVG sketches from a text prompt to help explain concepts visually.
- **Auto Lesson Planner**: Automatically generate a detailed, time-structured lesson plan from a weekly syllabus.

### Future Ideas

- **Audio Reading Assessment**: Assess student reading fluency by comparing their voice input to a script.
- **Gamified Learning Mini-App**: Host interactive learning games based on generated content.

---

## 4. Technologies Used

- **Frontend**: Next.js, React, TypeScript
- **Styling**: Tailwind CSS, ShadCN UI
- **Generative AI**: Firebase Genkit with Google's Gemini models (including Gemini Pro Vision, Gemini Pro, Gemini TTS and an experimental Image Generation model)
- **Voice Commands**: Web Speech API for hands-free navigation and input.
- **Hosting**: Firebase App Hosting

---

## 5. High-Level Architecture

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
3.  **Genkit Flows**: Server Actions in the Next.js app invoke Genkit flows for all AI functionality.
4.  **Google AI (Gemini)**: The Genkit flows make calls to the Gemini models to perform tasks like content generation, image analysis, and text-to-speech.
