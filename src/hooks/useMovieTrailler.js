import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux';
import { API_OPTIONS } from '../utils/Constant';
import { addTrailerVideo } from '../utils/moviesSlice';

const  useMovieTrailler = (movieId)=> {
 
    const dispatch = useDispatch();
  //fetch trailer video && updating the store with trailer video

  const getMovieVideos = async () => {
    const data = await fetch(
      "https://api.themoviedb.org/3/movie/"+ 
      movieId + 
      "/videos?language=en-US",
      API_OPTIONS,
    );
    const json = await data.json();
    

    const filterData = json.results.filter((video) => video.type === "Trailer");
    const trailer = filterData.length ? filterData[0] : json.results[0];
    dispatch(addTrailerVideo(trailer))
  };
  useEffect(() => {
    getMovieVideos();
    // Fetch video background data
  }, []);
}

export default useMovieTrailler
