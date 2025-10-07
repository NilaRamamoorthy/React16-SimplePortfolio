import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="bg-orange-300 text-white px-4 py-3">
      <ul className="flex space-x-4">
        <li><Link to="/" className="hover:underline">Home</Link></li>
        <li><Link to="/about" className="hover:underline">About</Link></li>
        <li><Link to="/contact" className="hover:underline">Contact</Link></li>
      </ul>
    </nav>
  )
}
