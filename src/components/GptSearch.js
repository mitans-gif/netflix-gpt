import React from 'react'
import GptSearchBar from './GptSearchBar'
import GptSuggestion from './GptSuggestion'
import { netflixiconlogo } from '../utils/constants'

const GptSearch = () => {
  return (
    
    <div>
        <div className='fixed -z-10'><img src={netflixiconlogo} 
              alt='logo'/></div>
        <GptSearchBar />
        <GptSuggestion />
    </div>
  )
}

export default GptSearch