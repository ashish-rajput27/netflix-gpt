import React from "react";
import MovieList from "./MovieList";
import { useSelector } from "react-redux";

function SecondaryConatiner() {
  const movies = useSelector((store) => store.movies);
  return (
    <div className=" bg-black">
      <div className="-mt-70 pl-12 relative z-20">
        <MovieList title={" Now Playing "} movies={movies.NowPlayingMovies} />
        <MovieList title={" Trending"} movies={movies.NowPlayingMovies} />
        <MovieList title={" Popular "} movies={movies.PopularMovies} />
        <MovieList
          title={"Upcoming Movies "}
          movies={movies.NowPlayingMovies}
        />
        <MovieList title={" Horor "} movies={movies.NowPlayingMovies} />
      </div>
    </div>
  );
}

export default SecondaryConatiner;
