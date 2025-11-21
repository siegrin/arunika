<div align="center">
  <img src="public/arunika-logo-horizontal-transparent.png" alt="Arunika Logo" width="400"/>
</div>

<h1 align="center">Arunika - Where Cultures Are Rewoven</h1>

<p align="center">
  A modern, sustainable fashion e-commerce experience built with Next.js, telling the legendary story of Sangkuriang through interactive design and generative AI.
</p>

<div align="center">
  <img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js"/>
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React"/>
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS"/>
  <img src="https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black" alt="Firebase"/>
  <img src="https://img.shields.io/badge/Genkit-4285F4?style=for-the-badge&logo=google-cloud&logoColor=white" alt="Genkit"/>
</div>

---

## 📋 Table of Contents

- [About The Project](#-about-the-project)
- [✨ Key Features](#-key-features)
- [🛠️ Built With](#️-built-with)
- [🚀 Getting Started](#-getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
- [📂 Project Structure](#-project-structure)
- [🖼️ Preview](#️-preview)
- [🤝 Contributing](#-contributing)
- [📜 License](#-license)

---

## 📖 About The Project

**Arunika** is more than just a fashion brand; it's a digital storytelling platform that weaves Indonesian folklore into tangible, sustainable products. This project brings the legend of **Sangkuriang** to life through an immersive web experience, combining rich narrative with modern e-commerce functionality.

Our mission is to:
-   **Revitalize Culture:** Re-introduce ancient legends to a modern audience through compelling visual storytelling.
-   **Promote Sustainability:** Showcase a collection built on eco-friendly principles like upcycling and natural dyes.
-   **Innovate with AI:** Enhance the user experience with cutting-edge features like AI-powered Virtual Try-On.

<img src="public/Preview-buat-page-about.png" alt="Project Preview"/>

---

## ✨ Key Features

-   **Interactive Narrative:** An immersive, scroll-based story page that walks users through the legend of Sangkuriang with beautiful visuals and animations.
-   **AI Virtual Try-On:** Users can upload a photo or use their camera to see how products look on them, powered by Google's Generative AI.
-   **Modern E-Commerce:** A clean, elegant product collection and detail pages designed for a seamless shopping experience.
-   **Fully Responsive Design:** A beautiful and functional interface across all devices, from mobile phones to desktops.
-   **Animated UI:** Smooth, fluid animations powered by Framer Motion provide a polished and engaging user experience.

---

## 🛠️ Built With

This project leverages a modern, server-centric web stack to deliver a fast and feature-rich experience.

-   **[Next.js](https://nextjs.org/)** - React framework for server-side rendering and static site generation.
-   **[React](https://reactjs.org/)** - JavaScript library for building user interfaces.
-   **[Tailwind CSS](https://tailwindcss.com/)** - A utility-first CSS framework for rapid UI development.
-   **[ShadCN UI](https://ui.shadcn.com/)** - Re-usable components built using Radix UI and Tailwind CSS.
-   **[Genkit (Firebase)](https://firebase.google.com/docs/genkit)** - An open-source framework for building robust, production-ready AI-powered features.
-   **[Framer Motion](https://www.framer.com/motion/)** - A production-ready motion library for React.
-   **[TypeScript](https://www.typescriptlang.org/)** - Statically typed superset of JavaScript.

---

## 🚀 Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

Make sure you have Node.js and npm (or yarn/pnpm) installed on your machine.
-   **Node.js** (v20 or newer recommended)
    ```sh
    https://nodejs.org/
    ```

### Installation

1.  **Clone the repository** (replace `your-username` with your GitHub username)
    ```sh
    git clone https://github.com/your-username/arunika-project.git
    cd arunika-project
    ```

2.  **Install NPM packages**
    ```sh
    npm install
    ```

3.  **Set up Environment Variables**
    Create a `.env.local` file in the root of the project and add your Firebase and Google AI API keys.
    ```env
    # Add your Gemini API Key for Genkit AI features
    GEMINI_API_KEY=YOUR_GEMINI_API_KEY
    ```

4.  **Run the Development Server**
    ```sh
    npm run dev
    ```
    Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

5.  **Run the Genkit AI Server (in a separate terminal)**
    For the AI features to work, you need to run the Genkit development server.
    ```sh
    npm run genkit:dev
    ```

---

## 📂 Project Structure

Here's a brief overview of the key files and folders in the project:

```
.
├── .github/                 # GitHub-specific files (e.g., CI workflows)
├── public/                  # Static assets like images and fonts
├── src/
│   ├── app/                 # Next.js App Router: pages and layouts
│   │   ├── (pages)/         # Page components (Home, About, Collection, etc.)
│   │   ├── globals.css      # Global styles and Tailwind directives
│   │   └── layout.tsx       # Root application layout
│   │
│   ├── ai/                  # Genkit AI flows and configuration
│   │   ├── flows/           # AI business logic (e.g., virtual-try-on.ts)
│   │   └── genkit.ts        # Genkit plugin initialization
│   │
│   ├── components/          # Reusable React components
│   │   ├── layout/          # Layout components (Header, Footer)
│   │   └── ui/              # ShadCN UI components
│   │
│   ├── hooks/               # Custom React hooks
│   │
│   └── lib/                 # Helper functions, type definitions, and static data
│       ├── products.ts      # Static data for the product collection
│       └── utils.ts         # Utility functions like cn()
│
├── .gitignore               # Files and folders to ignore in version control
├── CONTRIBUTING.md          # Guidelines for contributing to the project
├── LICENSE                  # Project software license
├── README.md                # This file
├── next.config.ts           # Next.js configuration
└── package.json             # Project dependencies and scripts
```

---

## 🖼️ Preview

<div align="center">
  <img src="public/tangkuban-perahu.jpg" alt="Hero Section" width="80%"/>
  <p><em>The immersive homepage hero section.</em></p>
</div>
<br/>
<div align="center">
  <img src="public/chapter3.png" alt="Story Section" width="80%"/>
  <p><em>An example of the interactive story chapter.</em></p>
</div>

---

## 🤝 Contributing

Contributions are what make the open source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

If you have a suggestion that would make this better, please fork the repo and create a pull request. You can also simply open an issue with the tag "enhancement".
Don't forget to give the project a star! Thanks again!

1.  Fork the Project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'feat: Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

Please read `CONTRIBUTING.md` for details on our code of conduct, and the process for submitting pull requests to us.

---

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.
