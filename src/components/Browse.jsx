import Header from "./Header";
import useNowPlayingMovies from "../hooks/useNowPlayingMovies";
import MainContainer from "./MainContainer";
import SecondaryConatiner from "./SecondaryConatiner";
import usePopularMovies from "../hooks/usePopular";
import useTrandingMovies from "../hooks/useTrandingMovies";
import useUpcomingMovies from "../hooks/useUpcomingMovies ";
import useHorrorMovies from "../hooks/useHorrorMovies ";
import GptSearch from "./GptSearchPage";
import { useSelector } from "react-redux";
const Browse = () => {
  const showGptSearch = useSelector(store=> store.gpt.showGptSearch)
  useNowPlayingMovies();
  usePopularMovies();
  useUpcomingMovies();
  useTrandingMovies();
  useHorrorMovies();
  return (
    <div>
      <Header />
      {
        showGptSearch ? (<GptSearch/> ): (<>
        <MainContainer/>
        <SecondaryConatiner/>
        </> 
      )}
     
    </div>
  );
};

export default Browse;
