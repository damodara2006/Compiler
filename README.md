<img width="1866" height="600" alt="image" src="https://github.com/user-attachments/assets/fbe7bb8e-b825-46cb-872c-712f43d2fcd0" />
# Compiler

A modern, web-based code compiler and execution environment built with React and Vite. This application provides an interactive coding interface powered by the RunCode widget, allowing users to write, compile, and execute code directly in their browser.

## Features

- **Interactive Code Editor**: Full-featured code editor with syntax highlighting
- **Multi-language Support**: Compile and run code in multiple programming languages
- **Real-time Execution**: Instant code compilation and execution
- **Modern UI**: Clean, responsive interface built with React
- **Fast Development**: Powered by Vite for lightning-fast development experience
- **Code Linting**: ESLint integration for code quality assurance
- **Cross-platform**: Works on any modern web browser

## Tech Stack

- **Frontend Framework**: React 19.1.1
- **Build Tool**: Vite 7.1.7
- **Code Execution**: RunCode Widget Integration
- **Linting**: ESLint with React-specific plugins
- **Development**: Hot Module Replacement (HMR)

## Prerequisites

Before running this project, make sure you have the following installed:

- Node.js (version 16.0 or higher)
- npm or yarn package manager

## Getting Started

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Compiler
```

2. Install dependencies:
```bash
npm install
```

### Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Building for Production

Create a production build:
```bash
npm run build
```

### Preview Production Build

Preview the production build locally:
```bash
npm run preview
```

### Code Linting

Run ESLint to check code quality:
```bash
npm run lint
```

## Docker Support

This project includes Docker support for containerized deployment.

Build the Docker image:
```bash
docker build -t compiler-app .
```

Run the container:
```bash
docker run -p 5173:5173 compiler-app
```

## Project Structure

```
Compiler/
├── public/           # Static assets
│   └── vite.svg     # Vite logo
├── src/             # Source code
│   ├── assets/      # Project assets
│   │   └── react.svg
│   ├── App.jsx      # Main application component (RunCode widget)
│   └── main.jsx     # Application entry point
├── Dockerfile       # Docker configuration
├── eslint.config.js # ESLint configuration
├── index.html       # HTML template
├── package.json     # Project dependencies and scripts
├── vite.config.js   # Vite configuration
└── README.md        # Project documentation
```

## Configuration

### Vite Configuration

The project is configured to run on:
- Host: `0.0.0.0` (accessible from any network interface)
- Port: `5173`

### ESLint Configuration

ESLint is configured with:
- React-specific rules
- React Hooks linting
- React Refresh support
- Modern JavaScript standards

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Commit your changes: `git commit -am 'Add some feature'`
4. Push to the branch: `git push origin feature/your-feature-name`
5. Submit a pull request


## 🔧 Troubleshooting

### Common Issues

1. **Port already in use**: If port 5173 is occupied, Vite will automatically find the next available port.

2. **Node version compatibility**: Ensure you're using Node.js version 16.0 or higher.

3. **Dependency issues**: Try deleting `node_modules` and `package-lock.json`, then run `npm install` again.


