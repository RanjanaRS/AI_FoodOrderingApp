import React from "react";
import { useSelector } from "react-redux";
import "./css/count.css";

const CountRestaurant = () => {
  const { restaurants, showVegOnly, loading, error } = useSelector(
    (state) => state.restaurants
  );

  const totalRestaurants = restaurants.length;

  const vegRestaurants = restaurants.filter(
    (restaurant) => restaurant.isVeg
  ).length;

  return (
    <div>
      {loading ? (
        <p>Loading restaurant count...</p>
      ) : error ? (
        <p>Error: {error}</p>
      ) : (
        <p className="NumOfRestro">
          {showVegOnly ? vegRestaurants : totalRestaurants}
          <span className="Restro">
            {showVegOnly
              ? vegRestaurants === 1
                ? " restaurant"
                : " restaurants"
              : totalRestaurants === 1
              ? " restaurant"
              : " restaurants"}
          </span>
        </p>
      )}
      <hr />
    </div>
  );
};

export default CountRestaurant;

















// import React, { useEffect } from "react";
// import { useSelector, useDispatch } from "react-redux";
// import { getRestaurants } from "../redux/actions/restaurantAction";
// import "./css/count.css";

// const CountRestaurant = () => {
//   const dispatch = useDispatch();

//   const { count, pureVegRestaurantsCount, showVegOnly, loading, error } =
//     useSelector((state) => state.restaurants);

//   useEffect(() => {
//     dispatch(getRestaurants());
//   }, [dispatch, showVegOnly]);

//   return (
//     <div>
//       {loading ? (
//         <p> Loading restaurant count...</p>
//       ) : error ? (
//         <p>Error: {error}</p>
//       ) : (
//         <p className="NumOfRestro">
//           {showVegOnly ? pureVegRestaurantsCount : count}
//           <span className="Restro">
//             {showVegOnly
//               ? pureVegRestaurantsCount === 1
//                 ? " restaurant"
//                 : " restaurants"
//               : count === 1
//               ? " restaurant"
//               : " restaurants"}
//           </span>
//         </p>
//       )}
//       <hr></hr>
//     </div>
//   );
// };

// export default CountRestaurant;
