// useContext = React Hook that allows sharing data
// between many components WITHOUT passing props manually
// through every level (avoids "prop drilling")

// ==============================
// useContext — CORE CONCEPT NOTES
// ==============================
//
// useContext is a React Hook that allows you to SHARE data
// between components WITHOUT passing props manually
// through every level of the component tree.
//
// This solves a common React problem called:
// 👉 "Prop Drilling"
//
// ---------------------------------
// ❌ PROP DRILLING PROBLEM
// ---------------------------------
// When data is passed like this:
//
// App → ComponentA → ComponentB → ComponentC → ComponentD
//
// Even if only ComponentD needs the data,
// every intermediate component MUST receive and forward props.
// This makes code:
// - Hard to read
// - Hard to maintain
// - Easy to break
//
// ---------------------------------
// ✅ useContext SOLUTION
// ---------------------------------
// With useContext:
// - Data is stored in ONE place (Provider)
// - Any child component can READ it directly
// - No unnecessary props
//
// ---------------------------------
// IMPORTANT: useContext is NOT an API call
// ---------------------------------
// ❗ Many beginners confuse Context API with HTTP APIs
//
// Context API:
// - Built INTO React
// - Used for STATE SHARING
// - Works only INSIDE the React app
//
// HTTP / REST API:
// - Comes from a SERVER (backend)
// - Used for fetching data (users, posts, etc.)
// - Uses fetch / axios
//
// 👉 Context does NOT replace APIs
// 👉 Context often STORES data fetched FROM APIs
//
// ---------------------------------
// When should you use useContext?
// ---------------------------------
// ✅ Good use cases:
// - Logged-in user info
// - Theme (dark / light)
// - Language settings
// - App-wide configuration
//
// ❌ Bad use cases:
// - Very large or complex state logic
// - High-frequency updates (use Redux/Zustand instead)
//
// ---------------------------------
// Context flow in THIS project
// ---------------------------------
//
// 1️⃣ Context is CREATED in ComponentA
// 2️⃣ ComponentA PROVIDES the value
// 3️⃣ ComponentB, C, D CONSUME the value
//
// App.jsx does NOT:
// - create context
// - consume context
//
// App.jsx only STARTS the tree
//
// ---------------------------------
// Mental Model (Very Important)
// ---------------------------------
// Think of Context like:
// "A global variable, but only for a specific component tree"
//
// Not truly global like window,
// but shared where Provider allows.
//
// ==============================

import ComponentA from "./ComponentA"

function App() {
  return (
    <>
      {/* Root of the component tree */}
      {/* Context starts working from ComponentA downward */}
      <ComponentA/>
    </>
  )
}

export default App

