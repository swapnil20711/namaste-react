import Shimmer from "./Shimmer";
import { useParams } from "react-router-dom";
import useRestaurantMenu from "../utils/hooks/useRestaurantMenu";
import useOnlineStatus from "../utils/hooks/useOnlineStatus";

const RestaurantMenu = () => {
  const { resId } = useParams();
  const { resInfo, error } = useRestaurantMenu(resId);
  const {onlineStatus} = useOnlineStatus();

  if (error) {
    return <h2 className="menu">Failed to load menu: {error.message}</h2>;
  }

  if (resInfo === null) {
    return <Shimmer />;
  }

  const { name, costForTwoMessage, cuisines } =
    resInfo?.data?.cards?.[2]?.card?.card?.info ?? {};
  const info =
    resInfo?.data?.cards?.[4]?.groupedCard?.cardGroupMap?.REGULAR?.cards?.[1]?.card?.card?.itemCards?.map(
      (item) => item.card?.info
    ) ?? [];


    console.log(onlineStatus);

  return (
    <div className="menu">
      <h1>{name ?? "unknown"}</h1>
      <h3>
        {cuisines?.join(", ")} - {costForTwoMessage}
      </h3>
      <h2>Menu</h2>

      <ul>
        {info.map((i) => (
          <li key={i.id}>
            {i.name} - ₹{(i.price ?? i.defaultPrice) / 100}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RestaurantMenu;
