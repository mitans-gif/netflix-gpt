import React from 'react'
import GptSearchBar from './GptSearchBar'
import GptSuggestion from './GptSuggestion'
import { netflixiconlogo } from '../utils/constants'

const GptSearch = () => {
  return (
     <><div className='fixed inset-0  -z-10'><img   className="w-full h-full object-cover"  src={netflixiconlogo} 
              alt='logo'/></div>
        <div className=' '>
        <GptSearchBar />
        <GptSuggestion />
    </div></>
    
  )
}

export default GptSearch