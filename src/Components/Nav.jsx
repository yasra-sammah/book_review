import { NavLink } from "react-router";
import "./Nav.css";

const Nav = () => {
    return (
        <div>
            <div className="navbar ">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <div >
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow border border-green-300">
        <NavLink className="NavLink" to = "/" className={({isActive })=>isActive ? "boreder border-green-300 " : "active" }>Home</NavLink>
        <NavLink className="NavLink" to = "/listed-books" className={({isActive })=>isActive ? "boreder border-green-300 " : ""}>Listed Books</NavLink>
        <NavLink className="NavLink" to = "/pages-to-read" className={({isActive })=>isActive ? "boreder border-green-300 " : ""}>Pages to Read</NavLink>



      </ul>
      </div>
    </div>
    <NavLink className="NavLink" to="/" className="btn btn-ghost text-2xl font-bold">Book Vibe</NavLink>
  </div>
  <div className="navbar-center hidden lg:flex ">
    <ul className="menu menu-horizontal px-1 gap-6 font-bold text-xl items-center">
        <NavLink className="NavLink" to = "/" className={({isActive })=>isActive ? "border rounded-2xl text-green-300 px-4 py-2" : " text-gray-500 px-4 py-2"}>Home</NavLink>
        <NavLink className="NavLink" to = "/listedbooks" className={({isActive })=>isActive ? "border rounded-2xl text-green-300 px-4 py-2" : " text-gray-500 px-4 py-2"}>Listed Books</NavLink>
        <NavLink className="NavLink" to = "/pagestoread" className={({isActive })=>isActive ? "border rounded-2xl text-green-300 px-4 py-2" : " text-gray-500 px-4 py-2"}>Pages to Read</NavLink>
    </ul>
  </div>
  <div className="navbar-end gap-4"> 
   <NavLink className="btn btn-success text-white" to="/login">Login</NavLink>
   <NavLink className="btn btn-accent text-white" to="/register">Sign Up</NavLink>
  </div>
</div>
        </div>
    );
};

export default Nav;