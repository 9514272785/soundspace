import React from "react";
import { Music2 } from "lucide-react";
import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import useAudio from "../hooks/useAudio";
import {
  pauseMusic, playMusic, setCurrentSong, setVolume, toggleRepeat, toggleShuffle
} from "../redux/playerSlice";
import { addRecentlyPlayed } from "../redux/librarySlice";
import PlayerControls from "./PlayerControls";

export default function MusicPlayer() {
  const dispatch = useDispatch();
  const player = useSelector((state) => state.player);
  const songs = useSelector((state) => state.songs.items);
  const { audioRef, handleTimeUpdate, handleLoadedMetadata, handleEnded, seek } = useAudio();

  const changeSong = useCallback((direction) => {
    if (!songs.length || !player.currentSong) return;
    let index = songs.findIndex((song) => song.id === player.currentSong.id);
    if (player.shuffle) {
      index = Math.floor(Math.random() * songs.length);
    } else {
      index = (index + direction + songs.length) % songs.length;
    }
    const nextSong = songs[index];
    dispatch(setCurrentSong(nextSong));
    dispatch(addRecentlyPlayed(nextSong));
  }, [dispatch, player.currentSong, player.shuffle, songs]);

  const togglePlayback = () => {
    if (!player.currentSong) {
      if (songs[0]) {
        dispatch(setCurrentSong(songs[0]));
        dispatch(addRecentlyPlayed(songs[0]));
      }
      return;
    }
    dispatch(player.isPlaying ? pauseMusic() : playMusic());
  };

  return (
    <>
      <audio ref={audioRef} onTimeUpdate={handleTimeUpdate} onLoadedMetadata={handleLoadedMetadata} onEnded={handleEnded} />
      <div className="bottom-player">
        <div className="now-playing">
          {player.currentSong ? (
            <>
              <img src={player.currentSong.image} alt="" />
              <div><strong>{player.currentSong.title}</strong><span>{player.currentSong.artist}</span></div>
            </>
          ) : (
            <div className="empty-track"><Music2 size={22} /><div><strong>Choose a track</strong><span>Your next favourite is waiting</span></div></div>
          )}
        </div>
        <PlayerControls
          isPlaying={player.isPlaying}
          onPlayPause={togglePlayback}
          onPrevious={() => changeSong(-1)}
          onNext={() => changeSong(1)}
          currentTime={player.currentTime}
          duration={player.duration}
          onSeek={seek}
          volume={player.volume}
          onVolumeChange={(value) => dispatch(setVolume(value))}
          shuffle={player.shuffle}
          onShuffle={() => dispatch(toggleShuffle())}
          repeat={player.repeat}
          onRepeat={() => dispatch(toggleRepeat())}
        />
        <div className="player-caption">SOUNDSPACE <span>•</span> NOW PLAYING</div>
      </div>
    </>
  );
}
