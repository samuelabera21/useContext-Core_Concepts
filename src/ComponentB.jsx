import ComponentC from "./ComponentC"
import { useContext } from "react"
import { userContext } from "./ComponentA"
import "./index.css"

function ComponentB() {

  // STEP 3️⃣: Consume context value
  // No props needed from ComponentA
  const herefromcontext = useContext(userContext);

  return (
    <div className="box">
        <h1>ComponentB</h1>

        {/* Data comes directly from context */}
        <h2>{`hello hello ${herefromcontext}`}</h2>

        <ComponentC/>
    </div>
  )
}
export default ComponentB
