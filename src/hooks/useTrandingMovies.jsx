
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { API_OPTIONS } from "../utils/Constant";
import { addTrandingMovies } from "../utils/moviesSlice";


const useTrandingMovies = ()=>{
    const dispatch = useDispatch();
    
      const getTrandingMovies = async () => {
        const data = await fetch(
               'https://api.themoviedb.org/3/movie/top_rated?language=en-US&page=1',
               API_OPTIONS
        );
        const json = await data.json();
        dispatch(addTrandingMovies(json.results));
      }
      useEffect(()=>{
        getTrandingMovies();
      },[])
}

export default useTrandingMovies;