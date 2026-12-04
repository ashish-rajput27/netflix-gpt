import React from 'react'
import GptSearchBar from './GptSearchBar'
import GptMovieSuggestion from './GptMovieSuggestion'
import { BG_URL } from '../utils/Constant'

const GptSearch = () => {
  return (
    <div>
       <div className="fixed inset-0">
        <img className=" w-full h-full object-cover"
          src={BG_URL}
          alt="logo"
        />
      </div>
      <GptSearchBar/>
      <GptMovieSuggestion/>
    </div>
        
      )
}

export default GptSearch
