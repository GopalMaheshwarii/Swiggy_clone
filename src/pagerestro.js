import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { Fetchdetails } from "./pagerestroslice";
import { Increase, Decrease } from "./cartslice";


function Listcard({ info,veg,nonveg }) {
    const dispatch = useDispatch();
    const { data } = useSelector((state) => state.cartslice);

    function Which({id, name, price, imageId}) {


        if (data[id]) {
            return (
                <div className="flex mt-3 items-center border border-gray-300 rounded-lg overflow-hidden">
                    <button
                        className="px-3 py-2 bg-green-500 text-white"
                        onClick={() => dispatch(Increase({id, name, price, imageId}))}
                    >
                        +
                    </button>
                    <h1>&nbsp;&nbsp;{data[id].count}&nbsp;&nbsp;</h1>
                    <button
                        className="px-3 py-2 bg-red-500 text-white"
                        onClick={() => dispatch(Decrease(id))}
                    >
                        -
                    </button>
                </div>
            );
        } else {
            return (
                <button
                    onClick={() => dispatch(Increase({id, name, price, imageId}))}
                    className="mt-3 bg-white border border-gray-300 text-green-600 font-semibold px-5 py-2 rounded-lg"
                >
                    ADD
                </button>
            );
        }
    }
    if (
        (veg && nonveg) || 
        (!nonveg && veg && info?.isVeg == 1) || 
        (!veg && nonveg && (!("isVeg" in info)))
    ) {
    return (
        <>
            <div className="flex justify-between gap-4">
                <div className="flex-1">
                    <div className="font-semibold text-lg">{info?.name}</div>
                    <div className="font-medium mt-1">
                        ₹
                        {Number(
                            info?.price ??
                                info?.finalPrice ??
                                info?.variantsV2?.pricingModels?.[0]?.price ??
                                0
                        ) / 100}
                    </div>
                    <div className="text-green-700 font-medium text-sm mt-2">
                        {`${info?.ratings?.aggregatedRating?.rating ?? ""} (${
                            info?.ratings?.aggregatedRating?.ratingCountV2 ?? ""
                        })`}
                    </div>
                    <div className="text-gray-500 text-sm mt-2 leading-6">{info?.description}</div>
                </div>
                <div className="w-[140px] md:w-[160px] flex flex-col items-center">
                    <img
                        className="w-[140px] h-[140px] md:w-[160px] md:h-[160px] rounded-xl object-cover shadow-sm"
                        src={`https://media-assets.swiggy.com/swiggy/image/upload/${info?.imageId}`}
                        alt=""
                    />
                    <Which id={info?.id} name={info?.name} imageId={info?.imageId} 
                            price={Number(info?.price ?? info?.finalPrice ?? info?.variantsV2?.pricingModels?.[0]?.price ?? 0)} 
                            />
                    <div className="text-gray-500">customisable</div>
                </div>
            </div>
            <div className="h-px my-6 bg-gray-200"></div>
        </>
    );
}
else{
    return <></>
}
}

// Flat category like "Flat @189"
function List({ value ,veg,nonveg }) {
    let [expand,setexpand]=useState(true);
    
    return (
        <>
            <div className="h-2 bg-gray-100 my-6 rounded-full"></div>
            <div>
                <div className="flex justify-between">
                <div className="font-bold text-xl md:text-2xl">{value?.title}</div>
                <button onClick={()=>setexpand(!expand)}><span className="material-symbols-outlined">{expand?"arrow_drop_down":"arrow_drop_up"}</span></button>
                {/* <Whichmenu/> */}
                </div>
                {
                    expand &&
                    value?.itemCards?.map((item) => (
                        <Listcard key={item?.card?.info?.id} info={item?.card?.info} veg={veg} nonveg={nonveg}/>
                    ))
                }
               </div>
        </>
    );

}

// Nested category like "Flavour Fun Range"
function Listsubcategoryexpand({cat,veg,nonveg }){
        let [subexpand,setsubexpand]=useState(true);

    return (
        <div >
            <div className="flex justify-between">
            <div className="font-bold text-xl mb-6">{cat?.title}</div>
            <button onClick={()=>setsubexpand(!subexpand)}><span className="material-symbols-outlined">{subexpand?"arrow_drop_down":"arrow_drop_up"}</span></button>
            </div>
            {
            subexpand && cat?.itemCards?.map((item) => (
                <Listcard key={item?.card?.info?.id} info={item?.card?.info}  veg={veg} nonveg={nonveg}/>
            ))}
        </div>
    )
}

function Listsubcategory({ value ,veg,nonveg  }) {
    let [expand,setexpand]=useState(true);
     
    return (
        <>
            <div className="h-3 bg-gray-200"></div>
            <div>
            <div className="flex justify-between">
                <div className="font-bold text-2xl mb-6">{value?.title}</div>
                <button onClick={()=>setexpand(!expand)}><span className="material-symbols-outlined">{expand?"arrow_drop_down":"arrow_drop_up"}</span></button>
                </div>
                {
                expand && value?.categories?.map((cat, index) => <Listsubcategoryexpand key={cat?.title + index} cat={cat} veg={veg} nonveg={nonveg}/> )}
            </div>
        </>
    );
}

// Detect type
function Twotypes({ value,veg,nonveg }) {
    if (value?.categories) {
        return <Listsubcategory value={value} veg={veg} nonveg={nonveg}/>;
    } else {
        return <List value={value} veg={veg} nonveg={nonveg}/>;
    }
}

// Menu container
function Menu({ data }) {
    let [veg,setveg]=useState(true);
    let [nonveg,setnonveg]=useState(true);

//    console.log("Data received:", data);
    
    // data?.data?.cards?.forEach((card, index) => {
    //     console.log(`Card ${index} keys:`, Object.keys(card));
    //     console.log(`Card ${index} full:`, card);
    // });
    
    let arr = null;
    data?.data?.cards?.forEach(card => {
        if (card?.groupedCard) {
            arr = card.groupedCard.cardGroupMap?.REGULAR?.cards;
        }
    });
    
    // console.log("Menu arr:", arr);
    
    if (!arr) {
        return <div className="flex justify-center m-5">Menu not found</div>;
    }

    let finalarr = arr.filter(
        (value) => "title" in (value?.card?.card || {})
    );
  
    return (
        <div className="container mx-auto px-4">
            <div className="flex mb-8 justify-center gap-4">

                 <button onClick={()=>setveg(!veg)} className={`min-w-[100px]  border border-black p-1.5 mr-[20px] text-white rounded-[6px] font-medium ${veg ? "bg-green-600" : "bg-gray-400"}`}>Veg</button>
                 <button onClick={()=>setnonveg(!nonveg)} className={`min-w-[100px] border border-black p-1.5 mr-[20px] text-white rounded-[6px] font-medium ${nonveg ? "bg-red-700" : "bg-gray-400"}`}>Non-Veg</button>
            </div>

            {finalarr.map((value, index) => (
                <Twotypes key={value?.card?.card?.title + "_" + index} value={value?.card?.card} veg={veg} nonveg={nonveg}/>
            ))}
        </div>
    );
}

// Search bar
function Search() {
    return (
        <div className="container mx-auto  px-4 sticky top-0 bg-white my-6 py-6">
            <input
                type="text"
                className=" bg-gray-300 w-[100%] rounded-full py-2 px-4"
                placeholder="Search menu..."
            />
        </div>
    );
}

// Main restaurant page
export default function Pagerestro() {
    const { name } = useParams();
    const dispatch = useDispatch();
    const { data, loading, error } = useSelector((state) => state.pagerestroslice);

    useEffect(() => {
        dispatch(Fetchdetails(name));
    }, []);

    if (loading) return <div className="flex items-center justify-center text-3xl font-semibold">Loading...</div>;
    if (error) return <div className="text-red-500">Error: {error}</div>;

    return (
        <div className="relative">
            <Search />
            <Menu data={data} />
        </div>
    )
}
