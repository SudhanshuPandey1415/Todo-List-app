# iTask - Modern Todo List App

A highly interactive, responsive, and visually stunning Todo List application built using React 19, Vite, and Tailwind CSS v4. It features a premium, modern design with custom micro-animations, glassmorphism, and a vibrant dark-gradient theme.

![App Screenshot Placeholder](https://via.placeholder.com/800x450/1e1b4b/ffffff?text=iTask+Todo+List+App) *(Generate an image/screenshot when deployed)*

## ✨ Features

- **Add Tasks**: Add todos easily, with input validation (must be longer than 3 characters). Support for pressing `Enter` to quickly save.
- **Edit Tasks**: Edit any task effortlessly. Clicking edit populates the input bar and automatically shifts focus back to the input box.
- **Complete Tasks**: Mark tasks complete with custom styled checkboxes, triggering a smooth line-through decoration and color shift.
- **Filter Completed Tasks**: Toggle the visibility of finished tasks with a modern "Show Finished" checkbox.
- **LocalStorage Persistence**: All tasks are automatically saved to your browser's local storage so you never lose your progress.
- **Premium Aesthetics**:
  - Custom dark-gradient background (`#0f172a` ➜ `#1e1b4b` ➜ `#312e81`)
  - Glassmorphic card container with backdrop blur, borders, and shadows
  - Responsive layout optimized for mobile, tablet, and desktop screens
  - Interactive hover state scaling and color transitions for task actions (Edit, Delete, Complete)

## 🛠️ Tech Stack

- **Core**: [React 19](https://react.dev/) + [Vite](https://vite.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [React Icons](https://react-icons.github.io/react-icons/)
- **ID Generation**: [uuid v4](https://www.npmjs.com/package/uuid)

## 🚀 Getting Started

To run the application locally on your computer, follow these simple steps:

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed.

### Installation & Run

1. Clone or download the repository to your local machine:
   ```bash
   git clone https://github.com/<your-username>/Todo-List-App.git
   cd "Todo List App"
   ```

2. Install the project dependencies:
   ```bash
   npm install
   ```

3. Start the local development server:
   ```bash
   npm run dev
   ```
   Open your browser and navigate to the local address (usually `http://localhost:5173`).

4. Build the production package:
   ```bash
   npm run build
   ```
   The compiled production-ready assets will be created in the `dist` folder.

## 📄 License
This project is open-source and available under the [MIT License](LICENSE).
