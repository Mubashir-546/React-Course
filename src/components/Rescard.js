import { CDN_URL } from "../utils/constants";

// const Rescard = ({resData}) => {
//   const {cloudinaryImageId , name,cuisines,deliveryTime,costForTwo} = resData?.data
//   return (
//     <div className="res-card" style={{ backgroundColor: "#FBF3D5" }}>
//       <div className="res-image">
//         <img
//           className="res-logo"
//           src={CDN_URL+ resData.data.cloudinaryImageId}
//         />
//       </div>
//       <div className="res-info">
//         <h1>{name}</h1>
//         <h1>{cuisines.join(",")}</h1>
//         {/* <h1><FontAwesomeIcon icon={faStar} /> {props.ratings}</h1> */}
//         <h1>{deliveryTime} minutes</h1>
//         <h1>₹ {costForTwo / 100} FOR TWO</h1>
        
//       </div>
//     </div>
//   );
// };


//3. Restaurant Card
const Rescard = (props) => {
    const {resData} = props;

    return (<div className="res-card">
        <img className="res-logo" src={CDN_URL+resData.data.cloudinaryImageId}/>
        <h3>{resData.data.name}</h3>
        <h4>{resData.data.cuisines.join(", ")}</h4>
        <h4>{resData.data.avgRating} stars</h4>
        <h4>{resData.data.deliveryTime} mins</h4>
        <h4>₹{resData.data.costForTwo/100} FOR TWO</h4>
    </div>);
};


export default Rescard;