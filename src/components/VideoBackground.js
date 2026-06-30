import { useSelector } from "react-redux";
import useMovieTrailer from "../hooks/useMovieTrailer";

const VideoBackground = ({ id }) => {
  useMovieTrailer(id);

  const movieTrailer = useSelector(
    (store) => store.movies?.trailerMovies
  );

  if (!movieTrailer) return null;

  return (
    <div className="relative w-screen aspect-video overflow-hidden bg-black">
      <iframe
        className="absolute top-1/2 left-1/2 w-[140vw] h-[140vh] -translate-x-1/2 -translate-y-1/2 scale-110 pointer-events-none"
        src={`https://www.youtube.com/embed/${movieTrailer.key}?autoplay=1&mute=1&controls=0&loop=1&playlist=${movieTrailer.key}&rel=0&modestbranding=1&playsinline=1`}
        title="Movie Trailer"
        allow="autoplay; encrypted-media"
        allowFullScreen
      ></iframe>

      {/* Left Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent"></div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 w-full h-72 bg-gradient-to-t from-black via-black/70 to-transparent"></div>
    </div>
  );
};

export default VideoBackground;