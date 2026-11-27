import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  pauseMusic,
  playMusic,
  setCurrentTime,
  setDuration
} from "../redux/playerSlice";

export default function useAudio() {
  const audioRef = useRef(null);
  const dispatch = useDispatch();
  const { currentSong, isPlaying, volume, repeat } = useSelector((state) => state.player);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (currentSong?.audio) {
      audio.src = currentSong.audio;
      audio.load();
      if (isPlaying) {
        audio.play().catch(() => dispatch(pauseMusic()));
      }
    } else {
      audio.removeAttribute("src");
      audio.load();
      dispatch(pauseMusic());
    }
  }, [currentSong, dispatch]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = volume;
    audio.loop = repeat;

    if (isPlaying && currentSong?.audio) {
      audio.play().catch(() => dispatch(pauseMusic()));
    } else {
      audio.pause();
    }
  }, [isPlaying, volume, repeat, currentSong, dispatch]);

  const handleTimeUpdate = () => {
    if (audioRef.current) dispatch(setCurrentTime(audioRef.current.currentTime));
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) dispatch(setDuration(audioRef.current.duration || 0));
  };

  const handleEnded = () => {
    if (!repeat) dispatch(pauseMusic());
  };

  const seek = (time) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time;
      dispatch(setCurrentTime(time));
    }
  };

  return { audioRef, handleTimeUpdate, handleLoadedMetadata, handleEnded, seek };
}
