import React from 'react'
import GptSearchBar from './GptSearchBar'
import GptSuggestion from './GptSuggestion'
import { netflixiconlogo } from '../utils/constants'

const GptSearch = () => {
  return (
    
    <div>
        <div className='absolute -z-10'><img src={netflixiconlogo} 
              alt='logo'/></div>
        <GptSearchBar />
        <GptSuggestion />
    </div>
  )
}

export default GptSearch