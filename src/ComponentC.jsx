import ComponentD from "./ComponentD"
import { useContext } from "react"
import { userContext } from "./ComponentA"
import "./index.css"

function ComponentC() {

  // useContext can be used in ANY nested component
  const heredatafromcontext = useContext(userContext);

  return (
    <div className="box">
        <h1>ComponentC</h1>

        {/* Same shared value */}
        <h2>{`hello ${heredatafromcontext}`}</h2>

        <ComponentD/>
    </div>
  )
}
export default ComponentC
