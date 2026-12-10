# React Hooks - Practical Examples

A focused collection of isolated examples demonstrating React's built-in hooks, Context API state sharing, and custom hook composition, built with **React** and **Vite**.

## Topics Covered

### Built-in Hooks (`src/Built-in-Hooks/`)
1. **`useState`** (`UseState.jsx`) — Local component state management and updates
2. **`useEffect`** (`UseEffect.jsx`) — Side effects, cleanup functions, and dependency synchronization
3. **`useRef`** (`UseRef.jsx`) — Persisting mutable values across renders and direct DOM access
4. **`useMemo`** (`UseMemo.jsx`) — Memoizing expensive computed values between renders
5. **`useCallback`** (`UseCallBack.jsx`) — Stabilizing function references across re-renders
6. **`useContext`** (`UseContext.jsx`) — Consuming shared state via `AppContext.jsx` without prop drilling
7. **`useReducer`** (`UseReducer.jsx`) — Predictable action-based state transitions for complex state logic
8. **`useLayoutEffect`** (`UseLayoutEffectHook.jsx`) — Synchronous DOM measurements and mutations before browser paint

### Custom Hooks (`src/Custom-Hooks/`)
9. **`useLocalStorage`** (`useLocalStorage.jsx`) — Syncing React state with browser `localStorage`

## Key Focus Areas

- Managing dependency arrays and avoiding stale state or redundant effects
- Understanding when `useMemo` and `useCallback` prevent unnecessary work
- Separating reusable stateful logic into custom hooks and shared context providers

## Repository Structure

```text
React-Hooks/
├── public/
├── src/
│   ├── assets/
│   ├── Built-in-Hooks/
│   │   ├── UseCallBack.jsx
│   │   ├── UseContext.jsx
│   │   ├── UseEffect.jsx
│   │   ├── UseLayoutEffectHook.jsx
│   │   ├── UseMemo.jsx
│   │   ├── UseReducer.jsx
│   │   ├── UseRef.jsx
│   │   └── UseState.jsx
│   ├── Components/
│   ├── Context/
│   │   └── AppContext.jsx
│   ├── Custom-Hooks/
│   │   └── useLocalStorage.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── eslint.config.js
├── index.html
├── package.json
├── vite.config.js
└── README.md