import React from "react";

export default function Shimmer() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* Whatsmind Section Shimmer */}
      <div className="container mx-auto px-4 mt-10 md:mt-16">
        <div className="w-80 h-8 bg-gray-200 rounded mb-4"></div>
        <div className="flex gap-4 md:gap-8 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
          {[...Array(8)].map((_, i) => (
            <div key={i} className="min-w-[90px] md:min-w-[120px] h-[90px] md:h-[120px] bg-gray-200 rounded-xl flex-shrink-0"></div>
          ))}
        </div>
      </div>

      <hr className="my-[30px] container mx-auto text-gray-200" />

      {/* Top Restaurant Chains Section Shimmer - Horizontal Scroll */}
      <div>
        <div className="container mx-auto px-4 w-96 h-8 bg-gray-200 rounded mb-8"></div>
        <div className="flex gap-5 container mx-auto px-4 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
          {[...Array(6)].map((_, i) => (
            <div key={i} className="w-[280px] flex-shrink-0">
              <div className="w-full h-[290px] bg-gray-200 rounded-2xl"></div>
              <div className="p-1 pt-3 space-y-2">
                <div className="w-3/4 h-6 bg-gray-200 rounded"></div>
                <div className="flex gap-2">
                  <div className="w-20 h-6 bg-gray-200 rounded-xl"></div>
                  <div className="w-24 h-6 bg-gray-200 rounded"></div>
                </div>
                <div className="w-full h-5 bg-gray-200 rounded"></div>
                <div className="w-2/3 h-5 bg-gray-200 rounded"></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <hr className="my-[30px] container mx-auto text-gray-200" />

      {/* Online Restaurants Section Shimmer - Grid Layout */}
      <div>
        <div className="container mx-auto px-4">
          <div className="w-[500px] h-8 bg-gray-200 rounded mb-8"></div>
        </div>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden border border-gray-100">
                <div className="w-full h-[220px] bg-gray-200"></div>
                <div className="p-4 space-y-2">
                  <div className="w-3/4 h-6 bg-gray-200 rounded"></div>
                  <div className="flex gap-2">
                    <div className="w-16 h-6 bg-gray-200 rounded-full"></div>
                    <div className="w-20 h-6 bg-gray-200 rounded"></div>
                  </div>
                  <div className="w-full h-5 bg-gray-200 rounded"></div>
                  <div className="w-1/2 h-5 bg-gray-200 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <hr className="my-[30px] container mx-auto text-gray-200" />

      {/* Bottom Section Shimmer */}
      <div className="h-[200px] bg-gray-100"></div>
    </div>
  );
}