# macOS Portfolio - Akash Jain

An interactive portfolio website that simulates a macOS desktop environment in the browser. Explore content by opening apps, browsing folders, and discovering details.

## Features

- **Desktop Environment**: Full-screen macOS-style desktop with draggable icons
- **Menu Bar**: Shows active app, clock, and system icons
- **Dock**: App launcher with hover magnification effect
- **Window Management**: Draggable windows with macOS traffic light buttons

### Apps

- **Finder**: File browser with sidebar, breadcrumbs, and search
- **Terminal**: Fully functional terminal with commands and easter eggs
- **Email**: Inbox with professional testimonials
- **YouTube**: Embedded Darmiyaan short film
- **Resume**: PDF viewer with zoom and download
- **Solitaire**: Fully playable Klondike solitaire

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Adding Your Resume

Place your resume PDF file at:
```
public/resume.pdf
```

## Tech Stack

- React 18 + Vite
- Tailwind CSS
- Zustand (state management)
- Framer Motion (animations)
- React Draggable
- React Markdown

## Terminal Commands

```bash
help          # Show available commands
about         # Open readme.md
ls            # List directory contents
cd <folder>   # Change directory
cat <file>    # Display file contents
clear         # Clear screen

# Easter eggs
whoami        # Who is Akash?
career        # View career timeline
cowsay <msg>  # ASCII cow art
fortune       # Random PM wisdom
matrix        # Matrix effect
coffee        # Get some coffee
```

## Project Structure

```
src/
├── apps/           # Application components
├── components/     # Shared UI components
├── data/           # File system and email data
└── stores/         # Zustand state stores
```

## Author

**Akash Jain**
- MBA Candidate, Cornell Tech (Class of 2026)
- Senior Product Manager
- [LinkedIn](https://www.linkedin.com/in/akash-jain07/)
- aj678@cornell.edu
