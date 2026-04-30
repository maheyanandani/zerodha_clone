import React from "react";
import { Link } from "react-router-dom";
import { useState } from "react";


const Menu = () => {
  
  let [isProfileDropDown,setIsProfileDropDown] = useState(false);
  let [selectedMenu , setSelectedMenu] = useState(0);

  const handleClick =(index)=>{
    setSelectedMenu(index);
  }

  const handleProfileClick =()=>{
    setIsProfileDropDown(!isProfileDropDown);
  }

  const menuClass = "menu";
  const activeMenuClass = "menu selected";

  return (
    <div className="menu-container">
      <img src="kite-logo.svg" style={{ width: "40px" }} />
      <div className="menus">
        <ul>
          <li>
            <Link to={"/"} onClick={()=>handleClick(0)}>
            <p className={selectedMenu===0?activeMenuClass:menuClass}>Dashboard</p>
            </Link>
          </li>
          <li>
            <Link to={"/orders"} onClick={()=>handleClick(1)}>
            <p  className={selectedMenu===1?activeMenuClass:menuClass}>Orders</p>
            </Link>
          </li>
          <li>
            <Link to={"/holdings"} onClick={()=>handleClick(2)}>
            <p  className={selectedMenu===2?activeMenuClass:menuClass}>Holdings</p>
            </Link>
          </li>
          <li>
            <Link to={"/positions"} onClick={()=>handleClick(3)}>
            <p  className={selectedMenu===3?activeMenuClass:menuClass}>Positions</p>
            </Link>
          </li>
          <li>
            <Link to={"/funds"} onClick={()=>handleClick(4)}>
            <p  className={selectedMenu===4?activeMenuClass:menuClass}>Funds</p>
            </Link>
          </li>
          <li>
            <Link to={"/apps"} onClick={()=>handleClick(5)}>
            <p  className={selectedMenu===5?activeMenuClass:menuClass}>Apps</p>
            </Link>
          </li>
        </ul>
        <hr />
        <div className="profile" onClick={handleProfileClick}>
          <div className="avatar">ZU</div>
          <p className="username">USERID</p>
        </div>
        {isProfileDropDown}
      </div>
    </div>
  );
};

export default Menu;