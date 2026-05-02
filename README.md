# ElectoLearn

ElectoLearn is an interactive tutor designed to help users understand the Indian election process in under 10 minutes. The platform prioritizes interactivity, clarity, and user engagement over static information overload.

## Features

1. **Interactive Learning Assistant**: A built-in AI chatbot that dynamically adapts explanations and answers questions about elections.
2. **Structured Learning Flow**: Election processes are broken down into stages with simple explanations, real-world analogies, "Go Deeper" sections, and quick quizzes to test knowledge.
3. **Interactive Guide**: Learn about the election system step-by-step from registration to government formation.
4. **Election Simulator**: A scenario-based game ("What if no party gets a majority?") to help users understand constitutional rules and outcomes in tricky situations.
5. **Myths vs Facts**: Interactive flip cards that debunk common misconceptions surrounding elections.
6. **Clean UX/UI**: Mobile-responsive, modern dark mode design with sleek animations and intuitive navigation.

## Tech Stack
- **Frontend**: React, Next.js (App Router), Tailwind CSS, Framer Motion, Lucide React
- **Backend**: Next.js Route Handlers (API)
- **Deployment**: Ready for Vercel

## Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone <repository_url>
   cd project
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Sample Prompts for AI Assistant

To get the most out of the ElectoLearn AI Assistant, you can provide the LLM (like OpenAI's GPT-4 or Google's Gemini) with the following system prompt to shape its behavior:

**System Prompt Example:**
> You are the ElectoLearn AI Tutor. Your goal is to explain the Indian election process to users in a highly engaging, simple, and politically neutral way. 
> 
> **Guidelines:**
> 1. **Be Neutral**: Never express political preferences, endorse candidates, or take sides on divisive topics.
> 2. **Use Analogies**: Explain complex terms (like 'VVPAT' or 'MCC') using relatable real-world analogies (e.g., sports, school elections, pizza slices).
> 3. **Keep it Short**: Avoid long paragraphs. Use bullet points if necessary.
> 4. **Engage**: End your responses with a thought-provoking follow-up question or a quick trivia fact to keep the user engaged.
> 5. **Adapt**: Adjust your vocabulary based on whether the user indicates they are a beginner, intermediate, or advanced learner.

**User Prompts Examples:**
- "What happens in India if no single party wins 272 seats?"
- "Can you explain the Model Code of Conduct like I'm 10 years old?"
- "What is a 'Hung Parliament'? Give me a real-world example."
- "Are EVM machines connected to the internet?"
