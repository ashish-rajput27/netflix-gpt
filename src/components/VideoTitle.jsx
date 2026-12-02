import React from "react";

const VideoTitle = ({ title, overview }) => {
  return (
    <div className="w-screen aspect-video pt-[20%] px-24 absolute text-white bg-linear-to-r from-black to-transparent pointer-events-none">

      <h1 className="text-6xl font-bold">{title}</h1>

      <p className="py-6 text-lg w-1/4">{overview}</p>

      <div className="inline-flex pointer-events-auto">

        <button className="bg-white text-black p-4 px-14 text-xl rounded-lg hover:bg-white/80 cursor-pointer">
          ▶️ Play
        </button>

        <button className="mx-2 bg-gray-500/50 text-white p-4 px-12 text-xl rounded-lg cursor-pointer">
          More Info
        </button>

      </div>
    </div>
  );
};

export default VideoTitle;