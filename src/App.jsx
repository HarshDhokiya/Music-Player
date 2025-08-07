import { useState, useRef, useEffect } from 'react'
import TrackList from './components/TrackList'
import SearchBar from './components/SearchBar'
import MusicPlayer from './Components/MusicPlayer'
import './App.css'

function App() {
  const [tracks, setTracks] = useState([])
  const [currentTrack, setCurrentTrack] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)
  const [loading, setLoading] = useState(false)
  const audioRef = useRef(null)


  const sampleTracks = [
    {
      trackId: 1,
      trackName: "Chill Vibes",
      artistName: "Demo Artist",
      artworkUrl100: "/abstract-soundscape.png",
      previewUrl: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav"
    },
    {
      trackId: 2,
      trackName: "Summer Breeze",
      artistName: "Sample Band",
      artworkUrl100: "/summer-music-album.png",
      previewUrl: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav"
    },
    {
      trackId: 3,
      trackName: "Night Drive",
      artistName: "Electronic Dreams",
      artworkUrl100: "/electronic-music-cover.png",
      previewUrl: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav"
    }
  ]

  useEffect(() => {
    setTracks(sampleTracks)
    setCurrentTrack(sampleTracks[0])
  }, [])

  const searchTracks = async (query) => {
    if (!query.trim()) {
      setTracks(sampleTracks)
      return
    }

    setLoading(true)
    // try {
    //   const response = await fetch(
    //     `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&media=music&limit=20`
    //   )
    //   const data = await response.json()

    //   // Filter for tracks that have preview URLs
    //   const musicTracks = data.results.filter(track => track.previewUrl)
    //   setTracks(musicTracks)
    // } catch (error) {
    //   console.error('Error searching tracks:', error)
    //   // Fallback to sample tracks on error
    //   setTracks(sampleTracks)
    // } finally {
    //   setLoading(false)
    // }
    try {
      const response = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(query)}&media=music&limit=20`)
      const data = await response.json()
      const musicTracks = data.results.filter(track => track.previewUrl)
      setTracks(musicTracks)
    } catch (error) {
      console.error('error searching teaks!', error)
      setTracks(sampleTracks)


    }
    finally {
      setLoading(false)
    }
  }

  const playTrack = (track) => {
    if (currentTrack?.trackId === track.trackId) {
      togglePlayPause()
    } else {
      setCurrentTrack(track)
      setIsPlaying(true)
    }
  }

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  const playNext = () => {
    const currentIndex = tracks.findIndex(track => track.trackId === currentTrack?.trackId)
    const nextIndex = (currentIndex + 1) % tracks.length
    setCurrentTrack(tracks[nextIndex])
    setIsPlaying(true)
  }

  // const currentIndex = tracks.findIndex(track => track.trackId === currentTrack?.trackId)
  const playPrevious = () => {

    const currentIndex = tracks.findIndex(track => track.tracked === currentTrack?.trackId)

    const prevIndex = currentIndex === 0 ? tracks.length - 1 : currentIndex - 1

    setCurrentTrack(tracks[prevIndex])
    setIsPlaying(true)
  }

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime)
    }
  }

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration)
    }
  }

  const handleSeek = (time) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time
      setCurrentTime(time)
    }
  }

  const handleVolumeChange = (newVolume) => {
    setVolume(newVolume)
    if (audioRef.current) {
      audioRef.current.volume = newVolume
    }
  }

  const handleTrackEnd = () => {
    playNext()
  }

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play()
      } else {
        audioRef.current.pause()
      }
    }
  }, [isPlaying, currentTrack])

  return (
    <div className="app">
      <header className="app-header">
        <h1> Music Player</h1>
        <SearchBar onSearch={searchTracks} loading={loading} />
      </header>

      <main className="app-main">
        <div className="player-section">
          {/* <MusicPlayer
            currentTrack={currentTrack}
            isPlaying={isPlaying}
            currentTime={currentTime}
            duration={duration}
            volume={volume}
            onTogglePlayPause={togglePlayPause}
            onNext={playNext}
            onPrevious={playPrevious}
            onSeek={handleSeek}
            onVolumeChange={handleVolumeChange}
          /> */}


          <MusicPlayer

            currentTrack={currentTrack}
            isPlaying={isPlaying}
            currentTime={currentTime}
            duration={duration}
            volume={volume}
            onTogglePlayPause={togglePlayPause}
            onNext={playNext}
            onPrevious={playPrevious}
            onSeek={handleSeek}
            onVolumeChange={handleVolumeChange}


          />
        </div>

        <div className="tracklist-section">
          {/* <TrackList
            tracks={tracks}
            currentTrack={currentTrack}
            isPlaying={isPlaying}
            onTrackSelect={playTrack}
            loading={loading}
          /> */}

            <TrackList
            tracks={tracks}
            currentTrack={currentTrack}
            isPlaying={isPlaying}
            onTrackSelect={playTrack}
            loading={loading}
            
            />


        </div>
      </main>

      {currentTrack && (
        <audio
          ref={audioRef}
          src={currentTrack.previewUrl}
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onEnded={handleTrackEnd}
          volume={volume}
        />
      )}
    </div>
  )
}

export default App



















// import React from 'react'
// import './App.css'

// function App() {
//   const [color, setColor] = React.useState("lightblue")

//   const colors = [
//     { name: 'Moonlit Aubergine', value: '#4B2840', textColor: 'white' },
//     { name: 'Cinderblush', value: '#D9A5A3', textColor: 'white' },
//     { name: 'Verdant Dusk', value: '#355E3B', textColor: 'black' },
//     { name: 'Oceanshade Blue', value: '#204B57', textColor: 'white' },
//     { name: 'Golden Mirage', value: '#D6A756', textColor: 'white' },
//     { name: 'Frosted Mulberry', value: '#B97FA8	', textColor: 'black' },
//     { name: 'Inkspire Black', value: '#1A1B2F', textColor: 'white' },
//     { name: 'Solar Veil', value: '#F9F3E5', textColor: 'white' },
//     { name: 'Crimson Eclipse', value: '#5C1A1B', textColor: 'white' },
//     { name: 'Tidal Mint', value: '#A8E6CF', textColor: 'white' },
//   ]

//   return (
//     <div className='main' style={{ backgroundColor: color }}>
//       <div className='all-btns'>
//         {colors.map((col) => (
//           <button
//             key={col.value}
//             onClick={() => setColor(col.value)}
//             style={{ backgroundColor: col.value, color: col.textColor }}
//           >
//             {col.name}

//           </button>
//         ))}
//       </div>
//     </div>

//   )
// }

// export default App




