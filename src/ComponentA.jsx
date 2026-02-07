import { useState, createContext } from "react"
import "./index.css"
import ComponentB from "./ComponentB"

// STEP 1️⃣: Create a Context object
// This context will store and share the "user" value
export const userContext = createContext();

function ComponentA() {

  // Local state (source of truth)
  // This value will be shared using context
  const [user, setUser] = useState("Samuel");

  return (
    <div className="box">
        <h1>ComponentA</h1>
        <h2>{`hello ${user}`}</h2>

        {/* STEP 2️⃣: Provide the context value */}
        {/* Any component inside Provider can access `user` */}
        <userContext.Provider value={user}>
          <ComponentB/>
        </userContext.Provider>

    </div>
  )
}
export default ComponentA
