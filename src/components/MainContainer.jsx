import React from 'react'
import { useSelector } from 'react-redux'
import VideoTitle from './VideoTitle'
import VideoBackeground from './VideoBackeground'
import { original } from '@reduxjs/toolkit'

function MainContainer() {
  const movies = useSelector(store=> store.movies?.NowPlayingMovies);
  if(!movies) return;
  const mainMovie = movies[0];

  const {original_title, overview, id} = mainMovie;
  
  
  return (
    <div>
      <VideoTitle title = {original_title} overview= {overview}/>
      <VideoBackeground movieId={id}/>
    </div>
  )
}

export default MainContainer
