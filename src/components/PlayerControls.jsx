import React from "react";
import { Pause, Play, Repeat, Shuffle, SkipBack, SkipForward, Volume2 } from "lucide-react";

export default function PlayerControls({
  isPlaying, onPlayPause, onPrevious, onNext, currentTime, duration,
  onSeek, volume, onVolumeChange, shuffle, onShuffle, repeat, onRepeat
}) {
  const formatTime = (time) => {
    if (!Number.isFinite(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60).toString().padStart(2, "0");
    return `${minutes}:${seconds}`;
  };

  return (
    <div className="player-controls">
      <div className="control-buttons">
        <button className={`subtle-control ${shuffle ? "control-active" : ""}`} onClick={onShuffle} aria-label="Shuffle"><Shuffle size={17} /></button>
        <button className="subtle-control" onClick={onPrevious} aria-label="Previous song"><SkipBack size={19} fill="currentColor" /></button>
        <button className="main-play" onClick={onPlayPause} aria-label={isPlaying ? "Pause" : "Play"}>
          {isPlaying ? <Pause size={19} fill="currentColor" /> : <Play size={19} fill="currentColor" />}
        </button>
        <button className="subtle-control" onClick={onNext} aria-label="Next song"><SkipForward size={19} fill="currentColor" /></button>
        <button className={`subtle-control ${repeat ? "control-active" : ""}`} onClick={onRepeat} aria-label="Repeat"><Repeat size={17} /></button>
      </div>
      <div className="progress-row">
        <span>{formatTime(currentTime)}</span>
        <input type="range" min="0" max={duration || 0} step="0.1" value={Math.min(currentTime, duration || 0)} onChange={(event) => onSeek(Number(event.target.value))} aria-label="Song progress" />
        <span>{formatTime(duration)}</span>
      </div>
      <div className="volume-row"><Volume2 size={17} /><input type="range" min="0" max="1" step="0.01" value={volume} onChange={(event) => onVolumeChange(Number(event.target.value))} aria-label="Volume" /></div>
    </div>
  );
}
