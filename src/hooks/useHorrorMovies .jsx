
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { API_OPTIONS } from "../utils/Constant";
import { addHorrorMovies } from "../utils/moviesSlice";


const useHorrorMovies = ()=>{
    const dispatch = useDispatch();
    
      const getHorrorMovies = async () => {
        const data = await fetch(
               "https://api.themoviedb.org/3/discover/movie?with_genres=27&language=en-US&page=1&include_adult=false",
               API_OPTIONS
        );
        const json = await data.json();
        dispatch(addHorrorMovies(json.results));
      }
      useEffect(()=>{
        getHorrorMovies();
      },[])
}

export default useHorrorMovies;
