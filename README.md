# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.




# Creative Agency Portfolio Platform

A modern, responsive Single Page Application (SPA) built with React, Vite, and Tailwind CSS to showcase creative agency projects dynamically.

## 🚀 Features
- **Dynamic Project List**: Displays an array of projects with images, descriptions, and tags.
- **Add New Projects**: A validated form to dynamically add new projects to the list without page reloads.
- **Real-time Search**: Filters projects instantly by title, description, or tags.
- **Responsive Design**: Polished UI that adapts seamlessly to mobile, tablet, and desktop screens.
- **Optimized State Management**: Uses React Context API and `useMemo` for efficient, global state handling.

## 🛠️ Setup & Usage Instructions

1. **Clone or download** this repository to your local machine.
2. Open your terminal and navigate to the project folder:
   ```bash
   cd portfolio-platform