import { Link } from "react-router-dom"
export default function NotFoundPage () {
  return (
    <div>
      <div>404 Not found</div>
      <div className="align-middle"><Link to='/'>Go to Home</Link></div>
      </div>
  )
}