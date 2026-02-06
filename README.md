# 🧠 React useContext — Clean State Sharing Without Prop Drilling

## Overview

`useContext` is a React Hook that allows **sharing state across multiple components**
without passing props through every level of the component tree.

It helps build **cleaner, more scalable, and easier-to-maintain** React applications.

---

## The Problem: Prop Drilling

Prop drilling happens when data is passed like this:



Even if only `ComponentD` needs the data, every intermediate component must receive and forward it.

This causes:
- Unnecessary boilerplate
- Tightly coupled components
- Reduced readability

---

## The Solution: useContext

`useContext` solves this by introducing a **shared data provider**.

### Basic Flow
1. Create a context using `createContext()`
2. Wrap components with `Context.Provider`
3. Read the value anywhere using `useContext()`

Any component inside the provider can access the data **directly**.

---

## Context API vs REST / HTTP APIs

These are often confused but serve very different purposes.

| Context API | REST / HTTP API |
|------------|-----------------|
| Built into React | Comes from backend servers |
| Client-side state sharing | Fetches remote data |
| No network request | Requires network calls |
| UI-level data | Persistent data |

> Context does **not** replace APIs.  
> It usually **stores and distributes data fetched from APIs**.

---

## When to Use useContext

### ✅ Recommended
- Logged-in user data
- Theme (dark / light)
- Language preferences
- App-wide settings

### ❌ Not Recommended
- Large, complex global state
- Frequently changing data  
  (Use Redux, Zustand, etc.)

---

## Mental Model

> **Context is a scoped global variable for a component tree**

It’s global where the provider allows — not global everywhere.

---

## Key Takeaway

**useContext removes prop drilling and enables clean, scalable state sharing in React applications.**
