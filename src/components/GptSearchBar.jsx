import React from "react";
import lang from "../utils/languageConstants";
import { useSelector } from "react-redux";

const GptSearchBar = () => {

  const langKey = useSelector(store=> store.config.lang)
  return (
    <div className="relative flex justify-center pt-36 px-4">
      <input
        type="text"
        placeholder={lang[langKey].gptSearchPlaceholder}
        className="bg-white text-black p-4 rounded-lg w-1/2"
      />

      <button className="bg-red-600 text-white px-6 rounded-lg ml-2 cursor-pointer">
        {lang[langKey].search}
      </button>
    </div>
  );
};

export default GptSearchBar;