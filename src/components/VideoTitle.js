import React from "react";

const VideoTitle = ({ title, overview }) => {
  return (
    <div className="absolute inset-0 z-20 flex items-center">
      <div className="ml-16 max-w-2xl text-white">
        <h1 className="md:text-6xl text-3xl font-extrabold drop-shadow-lg">
          {title}
        </h1>

        <p className=" hidden md:inline-block mt-6 mb-8 w-2/3 text-lg leading-8 text-gray-200 drop-shadow">
          {overview}
        </p>

        <div className="flex gap-4 my-4 md:my-0">
          <button className="rounded-md bg-white px-3 md:px-8 md:py-1 py-2 text-lg font-bold text-black hover:bg-gray-300 transition">
            ▶ Play
          </button>

          <button className="hidden md:inline-block rounded-md bg-gray-600/70 px-8 py-3 text-lg font-bold text-white hover:bg-gray-500 transition">
            ℹ More Info
          </button>
        </div>
      </div>
    </div>
  );
};

export default VideoTitle;