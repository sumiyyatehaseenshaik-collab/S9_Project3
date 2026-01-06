import { Link } from "react-router-dom"
import "../styles/master.css"

function Master() {
  return (
    <div className="center">
      
      <div className="header">
        <Link to="/">Main</Link>
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>




      <h1>This is Main Page</h1>
    </div>
  )
}

export default Master