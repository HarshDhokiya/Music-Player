const TrackList = ({ tracks, currentTrack, isPlaying, onTrackSelect, loading }) => {
  if (loading) {
    return (
      <div className="track-list">
        <h2>Tracks</h2>
        <div className="loading">Searching for tracks...</div>
      </div>
    )
  }

  if (tracks.length === 0) {
    return (
      <div className="track-list">
        <h2>Tracks</h2>
        <div className="no-tracks">No tracks found</div>
      </div>
    )
  }

  return (
    <div className="track-list">
      <h2>Tracks ({tracks.length})</h2>
      <div className="tracks">
        {tracks.map((track) => (
          <div
            key={track.trackId}
            className={`track-item ${currentTrack?.trackId === track.trackId ? 'active' : ''}`}
            onClick={() => onTrackSelect(track)}
          >
            <img
              src={track.artworkUrl100 || "/placeholder.svg?height=60&width=60&query=music album"}
              alt={`${track.trackName} artwork`}
              className="track-thumbnail"
            />
            
            <div className="track-info">
              <h4 className="track-title">{track.trackName}</h4>
              <p className="track-artist">{track.artistName}</p>
              {track.collectionName && (
                <p className="track-album">{track.collectionName}</p>
              )}
            </div>

            <div className="track-actions">
              {currentTrack?.trackId === track.trackId && isPlaying ? (
                <div className="playing-indicator">
                  <div className="wave"></div>
                  <div className="wave"></div>
                  <div className="wave"></div>
                </div>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TrackList
