# Technology Stack

## Core Technologies

- **Frontend Framework**: React 19 with TypeScript
- **State Management**: React Context API + useReducer pattern
- **Styling**: CSS (component-scoped CSS files, no CSS Modules despite naming)
- **Build Tool**: Vite 7
- **Storage**: LocalStorage for persistence
- **Type System**: TypeScript 5.9 with strict mode enabled

## Build Configuration

### TypeScript Config
- Target: ES2020
- Module: ESNext with bundler resolution
- Strict mode enabled with noUnusedLocals and noUnusedParameters
- JSX: react-jsx

### Vite Config
- Build target: ES2015
- Minifier: esbuild (default)
- Code splitting: React vendor chunk separation
- Dev server: Port 3000 with auto-open
- Preview server: Port 4173

## Common Commands

```bash
# Development
npm run dev              # Start dev server on port 3000

# Building
npm run build            # Type check + build
npm run build:prod       # Production build with type checking
npm run type-check       # Run TypeScript type checking only

# Preview
npm run preview          # Preview production build on port 4173
```

## Performance Optimizations

- React.memo for component memoization
- useCallback for function memoization
- useMemo for computed value caching
- Code splitting with manual chunks
- Minification via esbuild

## Browser Support

Modern browsers (latest Chrome/Edge, Firefox, Safari) with mobile browser support.
