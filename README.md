# Trello Clone

A fully functional Trello clone built with Next.js, TypeScript, and SCSS. This project demonstrates modern React development practices with clean architecture, SOLID principles, and comprehensive state management.

## 🚀 Technologies Used

- **Next.js 16.1.1** - React framework with App Router
- **TypeScript 5** - Full type safety
- **React 19.2.3** - Latest React with concurrent features
- **SCSS (Sass 1.97.1)** - Advanced styling with variables, mixins, and modules
- **@dnd-kit** - Modern, accessible drag and drop library
- **React Context API + useReducer** - Centralized state management
- **localStorage** - Client-side data persistence
- **uuid** - Unique ID generation

## ✨ Features

### Board Management
- ✅ Single demo board with editable title
- ✅ Persistent board state across sessions

### List Management
- ✅ Create, delete, and edit list titles inline
- ✅ Horizontal drag & drop to reorder lists
- ✅ Smooth animations and visual feedback

### Card Management
- ✅ Create, delete, and edit card titles inline
- ✅ Vertical drag & drop within lists
- ✅ Cross-list drag & drop to move cards between lists
- ✅ Comment count badge on cards

### Comments System
- ✅ Dedicated modal for card details
- ✅ Add and view comments with timestamps
- ✅ Persistent comment history

### User Experience
- ✅ Responsive design (desktop, tablet, mobile)
- ✅ Keyboard navigation support
- ✅ Accessible ARIA labels
- ✅ Smooth transitions and animations

## 🚀 Getting Started

### Prerequisites

- **Node.js** >= 20.9.0
- **npm** >= 10.0.0

### Installation

```bash
# Clone the repository
git clone https://github.com/MehdiiRezakhani/trello-clone
cd trello-clone

# Install dependencies
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

## 🏗️ Architecture & Code Quality

### SOLID Principles Implementation

- **Single Responsibility** - Each component has one clear purpose
- **Open/Closed** - Components are open for extension through props
- **Liskov Substitution** - TypeScript ensures type safety and substitutability
- **Interface Segregation** - Small, focused interfaces for each component
- **Dependency Inversion** - Components depend on Context abstraction

### Clean Code Practices

- Clear, descriptive naming conventions
- Logical folder structure by feature
- Full TypeScript coverage with strict mode
- Graceful error handling
- Custom hooks for reusable logic

### State Management

- Centralized state with Context API + useReducer
- Type-safe action creators
- Predictable state transitions
- Automatic localStorage persistence

## 🎨 SCSS Architecture

### Design System

- **Variables** - Colors, spacing, typography, shadows, breakpoints
- **Mixins** - Layout helpers, resets, responsive utilities
- **Modules** - Component-scoped styles with CSS Modules

### Best Practices

- Partials for shared styles
- BEM-inspired naming
- Mobile-first responsive design
- Minimal nesting depth
- Optimized for production

## 📝 Data Models

```typescript
interface Comment {
  id: string;
  text: string;
  createdAt: string;
}

interface Card {
  id: string;
  title: string;
  comments: Comment[];
  createdAt: string;
}

interface List {
  id: string;
  title: string;
  cards: Card[];
}

interface Board {
  id: string;
  title: string;
  lists: List[];
}
```

## 🌟 Best Practices Demonstrated

### React
- Functional components with hooks
- Custom hooks for reusable logic
- Context for global state
- Controlled components for forms

### TypeScript
- Strict mode enabled
- No implicit any
- Comprehensive type coverage
- Interface-based design

### Next.js
- App Router usage
- Client/Server component separation
- Optimized imports
- Static generation where possible

### Accessibility
- Semantic HTML elements
- ARIA labels and roles
- Keyboard navigation support
- Focus management

## 📚 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [SCSS Documentation](https://sass-lang.com/documentation/)
- [dnd-kit Documentation](https://docs.dndkit.com/)

## 🤝 Contributing

This project was built as an interview assignment to demonstrate:
- Modern React development skills
- Clean code and architecture
- TypeScript proficiency
- SCSS expertise
- State management understanding
- Drag & drop implementation
- Responsive design capabilities

## 📄 License

This project is for demonstration purposes.

## 🙏 Acknowledgments

- Inspired by [Trello](https://trello.com)
- Built with modern web technologies
- Follows industry best practices
- Demonstrates production-ready code quality
