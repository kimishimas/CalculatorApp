# Project Structure

## Directory Organization

```
src/
├── components/          # UI components (feature-based organization)
│   ├── Calculator/     # Calculator mode components
│   ├── Clock/          # Clock mode components
│   ├── UnitConverter/  # Unit conversion components
│   ├── HistoryPanel/   # History panel components
│   ├── Settings/       # Settings screen components
│   ├── common/         # Shared/reusable components (Button, Modal)
│   └── ErrorBoundary.tsx
├── contexts/           # React Context providers and hooks
├── hooks/              # Custom React hooks
├── utils/              # Pure utility functions
├── types/              # TypeScript type definitions
├── themes/             # Theme configuration objects
├── App.tsx             # Root component with mode switching
└── main.tsx            # Application entry point
```

## Component Architecture

### Component Structure Pattern
Each feature component follows this structure:
- `ComponentName/` folder
  - `ComponentName.tsx` - Main component logic
  - `ComponentName.css` - Component styles
  - `index.ts` - Re-export for clean imports
  - Additional sub-components as needed (e.g., Display.tsx, Keypad.tsx)

### Component Conventions
- Use React.FC type for functional components
- Wrap components with React.memo for performance optimization
- Use useCallback for event handlers passed to children
- Use useMemo for computed styles and complex calculations
- Include ARIA attributes for accessibility
- Add role and aria-label attributes to interactive elements

## State Management Pattern

### Context + Reducer Pattern
- Each major feature has its own Context (Calculator, Theme, History)
- Use useReducer for complex state logic
- Provide custom hooks (e.g., useCalculator, useTheme) for consuming context
- Memoize context values to prevent unnecessary re-renders
- Throw errors if hooks are used outside their providers

### Context Structure
```typescript
// 1. Define action types
type Action = { type: 'ACTION_NAME'; payload?: any };

// 2. Create reducer
function reducer(state: State, action: Action): State { ... }

// 3. Create context with typed value
const Context = createContext<ContextValue | undefined>(undefined);

// 4. Create provider with memoized actions
export function Provider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const actions = useCallback(...);
  const value = useMemo(() => ({ state, actions }), [state, actions]);
  return <Context.Provider value={value}>{children}</Context.Provider>;
}

// 5. Create custom hook
export function useFeature() {
  const context = useContext(Context);
  if (!context) throw new Error('Must be used within Provider');
  return context;
}
```

## File Naming Conventions

- Components: PascalCase (e.g., `Calculator.tsx`, `TaxButtons.tsx`)
- Utilities: camelCase (e.g., `calculator.ts`, `taxCalculator.ts`)
- Contexts: PascalCase with "Context" suffix (e.g., `CalculatorContext.tsx`)
- Hooks: camelCase with "use" prefix (e.g., `useKeyboardShortcuts.ts`)
- Types: camelCase (e.g., `index.ts` in types folder)
- CSS: Match component name (e.g., `Calculator.css`)

## Import Conventions

- Use named exports for components and utilities
- Use default export only for App.tsx
- Re-export from index.ts files for cleaner imports
- Import order: React/external → contexts → components → hooks → utils → types → styles

## Styling Conventions

- One CSS file per component
- Use BEM-like naming with component prefix (e.g., `.calculator__container`)
- Define CSS custom properties for theme values
- Apply theme colors via inline styles from context
- Use semantic class names (e.g., `.mode-button`, `.action-button`)
