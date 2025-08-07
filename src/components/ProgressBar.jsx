const ProgressBar = ({ currentTime, duration, onSeek }) => {
  const formatTime = (time) => {
    if (isNaN(time)) return '0:00'
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  const handleProgressClick = (e) => {
    const progressBar = e.currentTarget
    const rect = progressBar.getBoundingClientRect()
    const clickX = e.clientX - rect.left
    const width = rect.width
    const newTime = (clickX / width) * duration
    // const newTime = (clickX / width) * duration
    onSeek(newTime)
  }

  const progressPercentage = duration ? (currentTime / duration) * 100 : 0

  return (
    <div className="progress-section">
      <span className="time-display">{formatTime(currentTime)}</span>

      <div className="progress-bar" onClick={handleProgressClick}>
        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${progressPercentage}%` }}
          />
          <div
            className="progress-thumb"
            style={{ left: `${progressPercentage}%` }}
          />
        </div>
      </div>

      <span className="time-display">{formatTime(duration)}</span>
    </div>
  )
}

export default ProgressBar



/* 

 <div className="progress-section">
      <span className="time-display">{formatTime(currentTime)}</span>
      
      <div className="progress-bar" onClick={handleProgressClick}>
        <div className="progress-track">
          <div 
            className="progress-fill" 
            style={{ width: `${progressPercentage}%` }}
          />
          <div 
            className="progress-thumb" 
            style={{ left: `${progressPercentage}%` }}
          />
        </div>
      </div>
      
      <span className="time-display">{formatTime(duration)}</span>
    </div>

*/