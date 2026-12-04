import { createSlice } from "@reduxjs/toolkit";

const movieSlice = createSlice({
  name: "movies",

  initialState: {
    NowPlayingMovies: null,
    PopularMovies: null,
    UpcomingMovies: null,
    trailerVideo: null,
    TrandingMovies: null,
    HorrorMovies: null,
  },

  reducers: {
    addNowPlayingMovies: (state, action) => {
      state.NowPlayingMovies = action.payload;
    },
    addPopularMovies: (state, action) => {
      state.PopularMovies = action.payload;
    },
     addTrandingMovies: (state, action) => {
      state.TrandingMovies = action.payload;
    },
     addHorrorMovies: (state, action) => {
      state.HorrorMovies = action.payload;
    },
    addUpcomingMovies: (state, action) => {
      state.UpcomingMovies = action.payload;
    },
    addTrailerVideo: (state, action) => {
      state.trailerVideo = action.payload;
    },
  },
});

export const {
  addNowPlayingMovies,
  addTrandingMovies,
  addPopularMovies,
  addUpcomingMovies,
  addTrailerVideo,
  addHorrorMovies,
} = movieSlice.actions;

export default movieSlice.reducer;
