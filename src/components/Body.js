// import { useState } from "react";
// import Rescard from "./Rescard";
// import resLists from "../utils/mockData";

// const Body = () => {
  // const [listofRestuarents, setListofRestuarants] = useState([resLists]);

  // useEffect(() => {
  //   fetchData();
  // }, []);

  // const fetchData = async () => {
  // const data = await fetch (
  //   "https://www.swiggy.com/dapi/landing/PRE_SEARCH?lat=13.0035068&lng=77.5890953"
  // );

  //   const json = await data.json();
  //   console.log("API Response:", json);

    // Extract the restaurants array safely
    


    // setListofRestuarants(json?.cards?.ImageGridCards);
  // };

//   return (
//     <div className="res-cardContainer">
//       <div className="filter">
//         <button
//           className="filter-btn"
//           onClick={() => {
//             console.log("button Clicked ")
//           }}
//         >
//           Top Rated Restaurants
//         </button>
//       </div>

//       <div className="res-container">
//         {resLists.map((restaurant) => (
//           <Rescard key={restaurant.data.id} resData={restaurant} />
//         ))}
//       </div>
//     // </div>
//   );
// };
import RestaurantCard from "./Rescard";
import resLists from "../utils/mockData";
import {useState} from "react";

//2. Body Component
const Body = () => {
    /*
    Local state variable = Super powerful variable
    restaurantList - default value
    */
    const [listOfRestaurants, setListOfRestaurants] = useState(resLists);

    return <div className="body">
        <button className="res-filter" onClick={() => 
            {
                const filteredList = resLists.filter((restaurants) => restaurants.data.avgRating > 4);
                setListOfRestaurants(filteredList);//updating the state
            }}>
            Top Rated Restaurants
        </button>
        <button className="res-filter" onClick={() => 
            {
                const filteredList = resLists.filter((restaurant) => restaurant.data.avgRating < 4);
                setListOfRestaurants(filteredList);//updating the state
            }}>
            Low Rated Restaurants
        </button>
        <div className="res-container">
            {
                listOfRestaurants.map((restaurant) => (
                    <RestaurantCard key={restaurant.data.id} resData={restaurant}/>
                ))
            }
        </div>
    </div>
}


export default Body;
