import { useState, useEffect } from "react";
import { MENU_API_URL } from "../constants";

const useRestaurantMenu = (resId) => {
    const [resInfo, setResInfo] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchMenu();
    }, [])

    const fetchMenu = async () => {
        try {
            setError(null);
            const data = await fetch(MENU_API_URL + resId);
            if (!data.ok) {
                throw new Error(`Request failed with status ${data.status}`);
            }
            const json = await data.json();
            setResInfo(json);
        } catch (err) {
            // network failure, non-2xx response, or invalid JSON
            setError(err);
        }
    }

    return { resInfo, error };
}

export default useRestaurantMenu;
