import React from 'react'
import { IMG_CDN_URl } from '../utils/constants'

const MovieCard = ({ posterPath }) => {
  if (!posterPath) return null;

  return (
    <div className="w-44 md:w-48 lg:w-52 flex-shrink-0 transition-transform duration-300 hover:scale-110 hover:z-20 cursor-pointer px-05">
      <img
        className="rounded-md"
        alt="Movie Card"
        src={IMG_CDN_URl + posterPath}
      />
    </div>
  )
}

export default MovieCard