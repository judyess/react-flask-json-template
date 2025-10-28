import { NavLink } from "react-router-dom";

function Navigationbar(){

    return(
        <div className="main-links">
            <ul>
            <li><NavLink to="/" exact='true'>Home</NavLink></li>
            <li><NavLink to="/formhandler" exact='true'>Form Handler</NavLink></li>
            <li><NavLink to="/form" exact='true'>Form</NavLink></li>
            </ul>
            
        </div>
    )
}

export default Navigationbar;