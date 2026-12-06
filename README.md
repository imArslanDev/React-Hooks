# React Hooks - Practical Examples

Focused, isolated examples demonstrating core React hooks, rendering behavior, and custom hook composition built with React and Vite.

## Modules

1. **`useState`** — Local state updates, functional updaters, and batching behavior
2. **`useEffect`** — Side effects, cleanup functions, and dependency synchronization
3. **`useRef`** — Persisting mutable values across renders and accessing DOM nodes
4. **`useMemo`** — Avoiding redundant expensive computations between renders
5. **`useCallback`** — Stabilizing function references passed to memoized children
6. **`useContext`** — Scoped state sharing across nested component trees
7. **`useReducer`** — Action-driven state transitions for multi-field or complex state
8. **`useLayoutEffect`** — Pre-paint DOM measurements and synchronous layout adjustments
9. **Custom Hooks** — Extracting and reusing stateful logic across components

## Key Focus Areas

- Dependency management and avoiding stale state or infinite effect loops
- Distinguishing when memoization helps vs. adds overhead
- Separating UI rendering from reusable stateful logic

## Repository Layout

```text
src/
├── Built-In-Hooks/ # React Proivded Built in Hooks
├── Custom-Hooks/   # Custom hook implementations
└── App.jsx         # Uncomment the code you want to understand & run the project 