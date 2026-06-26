import {useState,useEffect} from "react"
import { useSelector,useDispatch } from "react-redux"
import { Fetchdata } from "./restaurantsslice"
import { Link } from "react-router";
import Shimmer from "./Shimmer";


export default function Restaurants(){
    let {data,loading,error}=useSelector((state)=>state.restaurantsslice);
    const dispatch=useDispatch();

    useEffect(()=>{
         dispatch(Fetchdata());
    },[])

    // useEffect(()=>{
    //     async function fetchData() {
    //         try {
    //             const proxyServer = "https://cors-anywhere.herokuapp.com/";
    //             const swiggyAPI = "https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.7040592&lng=77.10249019999999&is-seo-homepage-enabled=true";
    //             const response = await fetch(proxyServer + swiggyAPI);
    //             const givedata = await response.json();
    //             console.log(givedata?.data?.cards); 
    //             setdata(givedata);
    //         } catch (error) {
    //             console.error("Fetch failed:", error);
    //         }
    //     }
    //     fetchData(); // ✅ you forgot to call it
    // }, []);

    function Whatsmind({ data }) {

        let whatsdata = data?.data?.cards[0]?.card?.card?.imageGridCards?.info;
      
        return (
          <div className="">
            <h1 className="container mx-auto px-4 text-2xl md:text-3xl font-bold mt-10 md:mt-16">
              Shop groceries on Instamart
            </h1>
            <div
              className="flex overflow-x-auto pt-4 container mx-auto px-4 gap-4 md:gap-8"
              style={{ scrollbarWidth: "none" }}
            >
              {whatsdata?.map((value) => (
                <div key={value?.id} className="flex flex-col">
                  <a href={value?.action?.link}>
                    <img
                      className="min-w-[90px] md:min-w-[120px]"
                      src={`https://media-assets.swiggy.com/swiggy/image/upload/${value?.imageId}`}
                    />
                  </a>
                </div>
              ))}
            </div>
          </div>
        );
    }

    function Toprestaurants({ data }) {

        let restaurants = data?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants;

        function Card({value}){
            return (
                <>
                 <Link to={`city/delhi/${value?.id}`}>
                <div className="w-[280px] rounded-2xl flex flex-col cursor-pointer overflow-hidden">

                    <div className="relative">
                      <img className="rounded-2xl w-full h-[290px] object-cover" src={`https://media-assets.swiggy.com/swiggy/image/upload/${value?.cloudinaryImageId}`} ></img>

                    {(value?.aggregatedDiscountInfoV3?.header || value?.aggregatedDiscountInfoV3?.subHeader) && (
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/60 to-transparent p-3 rounded-b-2xl">
                      <p className="text-white font-bold text-xl">
                        {value?.aggregatedDiscountInfoV3?.header}{" "}
                        {value?.aggregatedDiscountInfoV3?.subHeader}
                      </p>
                    </div>
                    )}
                </div>

                  <div className="p-1 pt-3">
                      <h3 className="font-semibold text-lg truncate">{value?.name}</h3>

                      <div className="flex items-center gap-2 mt-1">
                        <span className="font-semibold bg-green-700 p-1 pr-2 rounded-xl text-white">⭐ {value?.avgRating}</span>
                        <span className="text-gray-700">• {value?.sla?.slaString}</span>
                      </div>
                      <p className="text-gray-500 truncate mt-1">{value?.cuisines?.join(", ")}</p>
                      <p className="text-gray-500 truncate">{value?.areaName}</p>
                    </div>
                  </div>
                </Link>
                </>
              );
            }
        return (
          <>
          <div className="container mx-auto px-4 font-bold text-2xl md:text-3xl">Top restaurants chains in Delhi</div>
          <div className="mt-8 flex gap-5 container  mx-auto px-4 overflow-x-auto overflow-y-hidden" style={{"scrollbarWidth":"none"}}>
                  {
                  restaurants?.map((value,index)=><Card key={value?.info?.id} value={value?.info}/>)
                 }
          </div>
          </>
        )
    }

    function Onlinerestaurants({ data }) {

        let restaurant = data?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants;

        function Card({value}){
          return (
              <Link to={`city/delhi/${value?.id}`}>
                  <div className="bg-white rounded-2xl overflow-hidden border border-gray-200 cursor-pointer">
                      <div className="relative">
                          <img className="w-full h-[220px] object-cover" src={`https://media-assets.swiggy.com/swiggy/image/upload/${value?.cloudinaryImageId}`} alt={value?.name}/>
                          
                          {value?.aggregatedDiscountInfoV3?.header && (
                              <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black to-transparent ">
                                <div className="text-white font-bold text-xl">{value.aggregatedDiscountInfoV3.header} {value.aggregatedDiscountInfoV3.subHeader}</div>
                              </div>
                          )}
                      </div>
                      
                      <div className="p-4">
                          <h3 className="font-semibold text-lg truncate min-h-[28px]">{value?.name}</h3>
                          <div className="flex items-center gap-1 mt-1">
                              <span className="bg-green-700 text-white rounded-full font-medium text-xs py-1 px-2">⭐ {value?.avgRating}</span>
                              <span className="text-gray-700 text-sm font-medium">• {value?.sla?.slaString || "30-35 mins"}</span>
                          </div>
                          <p className="text-gray-500 text-sm truncate mt-1">{value?.cuisines?.join(", ")}</p>
                          <p className="text-gray-400 text-sm truncate">{value?.areaName}</p>
                      </div>
                  </div>
                </Link>
          )
      }

        return (
            <>
                <div className="container mx-auto px-4">
                  <h2 className="font-bold text-2xl md:text-3xl mb-8">Restaurants with online food delivery in Delhi</h2>
                </div>
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {restaurant?.map((value, index) => (<Card key={value?.info?.id || index} value={value?.info}/>))}
                    </div>
                </div>
            </>
        )
    }


    
    function Bottom(){
        return (
          <>
          <div className="h-[200px] bg-black"></div>
          </>
        )
    }

    if(loading){
      return <Shimmer/>
    }
    return (
            <div className="min-h-screen overflow-x-hidden">
               <Whatsmind data={data}/>
               <hr className="my-[30px] container mx-auto text-gray-400"></hr>
               <Toprestaurants data={data}/>
               <hr className="my-[30px] container mx-auto  text-gray-400"></hr>
               <Onlinerestaurants data={data}/>
               <hr className="my-[30px] container mx-auto  text-gray-400"></hr>
               <Bottom/>
            </div>
    )

}