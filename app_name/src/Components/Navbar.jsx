import {Link,NavLink} from "react-router-dom"
const Navbar = () => {
  return (
    <nav>
        <ul>
            <li>
                <NavLink
                 to="/"
                 end
                 className={({ isActive })=>(isActive ? "active" : "")}
                 >Home</NavLink>
            </li>
            <li>
                <NavLink 
                to="/page2"
                className={({ isActive })=>(isActive ? "active" : "")}
                > Page2</NavLink>
            </li>
        </ul>
    </nav>
  );
}

export default Navbar