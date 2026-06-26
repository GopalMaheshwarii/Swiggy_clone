import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { Increase, Decrease } from "./cartslice";

export default function Cartbox() {
  let dispatch = useDispatch();
  let {data, totalcount} = useSelector((state) => state.cartslice);

  return (
    <div className="min-h-screen bg-gray-100 py-10">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold mb-6 text-[#ff5200]">Your Cart ({totalcount})</h1>

        {Object.keys(data).length === 0 ? (
          <p className="text-gray-500 text-center text-lg py-10">
            Your cart is empty 🛒
          </p>
        ):(
          Object.keys(data).map((id) => {
            const item = data[id];
            return (
              <div
                key={id}
                className="flex items-center justify-between border-b border-gray-200 py-4">
                <div className="flex-1">
                  <h2 className="text-lg font-semibold">{item.name}</h2>
                  <p className="text-gray-600">
                    ₹ {item.price ? (item.price / 100).toFixed(2) : "N/A"}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() =>
                      dispatch(
                        Increase({
                          id: id,
                          name: item.name,
                          price: item.price,
                          imageId: item.imageId,
                        })
                      )
                    }
                    className="bg-green-500 text-white w-8 h-8 rounded-full text-xl font-bold hover:bg-green-600">
                    +
                  </button>
                  <span className="text-lg font-medium w-6 text-center">
                    {item.count}
                  </span>
                  <button
                    onClick={() => dispatch(Decrease(id))}
                    className="bg-red-500 text-white w-8 h-8 rounded-full text-xl font-bold hover:bg-red-600">
                    -
                  </button>
                </div>
              </div>
            );
          })
        )}

      </div>
    </div>
  );
}

// export default function Cartbox(){
//     let dispatch=useDispatch();
//     let {data,totalcount}=useSelector((state)=>state.cartslice);

//     return (
//         <>
//         <div className="w-[1000px]">
//             {
//                 [...data.keys()].map((id,index)=>(
//                     <div key={id} className="">
//                         <div className="">{}</div>
//                     </div>
//                 ))
//             }

//         </div>
//         </>
//     )
// }