import RestaurantCard from "./RestaurantCard";
import restaurants from "../utils/mockData/restaurants.json";
import { useEffect, useState } from "react";
import Shimmer from "./Shimmer";
import { SWIGGY_LIST_URL } from "../utils/constants";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/hooks/useOnlineStatus";

const Body = () => {
  // Normal JS var
  // let listOfRestaurants = [restaurants[0], restaurants[1], restaurants[9]];

  // State variable -> Super power variable
  const [listOfRestaurants, setListOfRestaurants] = useState([]);
  const [filteredRestaurants, setFilteredRestaurants] = useState([]);
  const [searchText, setSearchText] = useState("");
  const {onlineStatus} = useOnlineStatus();

  const fetchData = async () => {
    try {
      const res = await fetch(SWIGGY_LIST_URL, {
        method: "GET",
      });

      if (!res.ok) {
        throw new Error(`Request failed with status ${res.status}`);
      }

      const json = await res.json();

      // Swiggy returns several grids (e.g. "Top chains" + "All restaurants")
      // that can contain the same restaurant, so dedupe by id.
      const byId = new Map();

      json.data.cards.forEach((card) => {
        const restList =
          card?.card?.card?.gridElements?.infoWithStyle?.restaurants;
        restList?.forEach((r) => {
          if (!byId.has(r.info.id)) byId.set(r.info.id, r);
        });
      });

      const restaurants = [...byId.values()];

      setListOfRestaurants(restaurants);
      setFilteredRestaurants(restaurants);
    } catch (err) {
      console.error("Error fetching restaurants", err);
    }
  };

  useEffect(() => {
    //After components render this will be called
    fetchData();
  }, []);

  if(onlineStatus===false){
    return <h1>Looks like you're offline! Please check your internet connection;</h1>
  }

  //conditional rendering
  return listOfRestaurants.length === 0 ? (
    <Shimmer />
  ) : (
    <div className="body">
      {/* <div className="search">Search</div> */}
      <div className="filter">
        <div className="search">
          <input
            value={searchText}
            type="text"
            className="search-box"
            onChange={(event) => {
              setSearchText(event.target.value);
            }}
          />
          <button
            onClick={() => {
              //filter restaurants and change the ui
              const filteredList = listOfRestaurants.filter(
                (restaurant) => restaurant.info.name.toLowerCase().includes(searchText.toLowerCase())
              );
              setFilteredRestaurants(filteredList);
            }}
          >
            Search
          </button>
        </div>
        <button
          onClick={() => {
            // filter logic here
            const filteredList = listOfRestaurants.filter(
              (restaurant) => restaurant.info.avgRating > 4
            );
            setFilteredRestaurants(filteredList);
          }}
          className="filter-btn"
        >
          Top rated restaurants
        </button>
      </div>
      <div className="res-container">
        {filteredRestaurants.map((restaurant) => {
          return (
            <Link key={restaurant.info.id} to={`/restaurant/${restaurant.info.id}`}>
            <RestaurantCard  restaurant={restaurant} />
            </Link>
          );
        })}
      </div>
    </div>
  );
};

//default export
export default Body;
