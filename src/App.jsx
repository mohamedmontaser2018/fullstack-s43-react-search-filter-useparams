import { NavLink } from 'react-router-dom'
import Navbar from './Home/Navbar'

function App() {
  return (
    <div>
      <Navbar />
      <header className="hero text-center">
        <h1 className="display-5 fw-bold">Instant37 Store</h1>
        <p className="lead">Products from dummyjson.com – search them and open the details page.</p>
        <NavLink to="/product" className="btn btn-light btn-lg">Shop now</NavLink>
      </header>
    </div>
  )
}
export default App
