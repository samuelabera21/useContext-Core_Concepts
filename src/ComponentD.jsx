import "./index.css"
import { useContext } from "react"
import { userContext } from "./ComponentA"

function ComponentD() {

  // Even the deepest component can access context
  const user = useContext(userContext);

  return (
    <div className="box">
        <h1>ComponentD</h1>
        <h2>{`by ${user}`}</h2>
    </div>
  )
}
export default ComponentD
