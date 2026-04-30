import React,{useState,useEffect,useContext} from "react";
import {Tooltip,Grow, Button} from '@mui/material';
import {BarChartOutlined, KeyboardArrowDown,KeyboardArrowUp, MoreHoriz} from "@mui/icons-material"
import axios from "axios";
import BuyActionWindow from "./BuyActionWindow";
import GeneralContext from "./GeneralContext";

const WatchList = () => {
  let [allOrders,setAllOrders] = useState([]);
  
  useEffect(()=>{
    axios.get("http://localhost:3002/allOrders").then((res)=>{
      setAllOrders(res.data);
    })
  },[])

  return (
    <div className="watchlist-container">
      <div className="search-container">
        <input
          type="text"
          name="search"
          id="search"
          placeholder="Search eg:infy, bse, nifty fut weekly, gold mcx"
          className="search"
        />
        <span className="counts"> {allOrders.length} / 50</span>
      </div>
      <ul className="list">
        {allOrders.map((stock,index)=>{
          return(
          <WatchListItem stock={stock} key={index}></WatchListItem>
        )})}
      </ul>
    </div>
  );
};

export default WatchList;


function WatchListItem({stock}){
const [showWatchList,setShowWatchList] = useState(false);
const mouseHandleEnter = (e)=>{
  setShowWatchList(true);
}
const mouseHandleExit = (e)=>{
  setShowWatchList(false);
}  
return(
   <li onMouseEnter={mouseHandleEnter} onMouseLeave={mouseHandleExit}>
    <div className="item">
      <p className={stock.isDown?"down":"up"}>{stock.name}</p>
      <div className="itemInfo">
        <span className="percent">{stock.percent}</span>
        {stock.isDown?(
          <KeyboardArrowDown className="down"/>
        ):(<KeyboardArrowUp className="up"/>)}
        <span className="price">{stock.price}</span>
      </div>
    </div>
    {showWatchList && <WatchListAction uid={stock.name}/>}
   </li>
  )
}



const WatchListAction = ({uid})=>{
  const generalContext = useContext(GeneralContext);

  const handleBuyClick = () => {
    generalContext.openBuyWindow(uid);
  };
  return(
    <>
    <span className="actions">
      <span>
        <Tooltip title="Buy (B)" placement="top" arrow TransitionComponent={Grow} onClick={handleBuyClick} >
          <Button className="buy">Buy</Button>
        </Tooltip>
        <Tooltip title="Sell(S)" placement="top" arrow TransitionComponent={Grow}>
          <Button className="sell">Sell</Button>
        </Tooltip>
        <Tooltip title="Charts(A)" placement="top" arrow TransitionComponent={Grow}>
          <Button className="analytics">
           <BarChartOutlined className="icon"/>
           </Button>
        </Tooltip>
        <Tooltip title="More(M)" placement="top" arrow TransistionComponent={Grow}>
          
          <Button className="more"><MoreHoriz className="icon"/></Button>
        </Tooltip>
      </span>
    </span>
  </>
  )
}