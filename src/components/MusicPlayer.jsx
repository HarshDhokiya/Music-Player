
import PlayerControls from './PlayerControls'
import ProgressBar from './Progressbar'
import VolumeControl from './VolumeControl'

const MusicPlayer = ({
  currentTrack,
  isPlaying,
  currentTime,
  duration,
  volume,
  onTogglePlayPause,
  onNext,
  onPrevious,
  onSeek,
  onVolumeChange
}) => {
  if (!currentTrack) {
    return (
      <div className="music-player">
        <div className="no-track">
          <p>Select a track to start playing</p>
        </div>
      </div>
    )
  }

  return (
    <div className="music-player">
      <div className="track-info">
        <img
          src={currentTrack.artworkUrl100 || "/placeholder.svg?height=100&width=100&query=music album"}
          alt={`${currentTrack.trackName} artwork`}
          className="track-artwork"
        />
        <div className="track-details">
          <h3 className="track-name">{currentTrack.trackName}</h3>
          <p className="artist-name">{currentTrack.artistName}</p>
        </div>
      </div>

      <div className="player-controls-section">
        <PlayerControls
          isPlaying={isPlaying}
          onTogglePlayPause={onTogglePlayPause}
          onNext={onNext}
          onPrevious={onPrevious}
        />
        
        <ProgressBar
          currentTime={currentTime}
          duration={duration}
          onSeek={onSeek}
        />
      </div>

      <div className="volume-section">
        <VolumeControl
          volume={volume}
          onVolumeChange={onVolumeChange}
        />
      </div>
    </div>
  )
}

export default MusicPlayer
