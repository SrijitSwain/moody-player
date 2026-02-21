import { useRef, useState, useEffect } from "react";
import { FaPlay, FaPause } from "react-icons/fa";
import "./MoodSongs.css";

const MoodSongs = ({ songs }) => {
  const audioRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // 🔥 RESET EVERYTHING WHEN SONG LIST CHANGES (MOOD CHANGE)
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current.src = "";
    }
    setCurrentIndex(null);
    setIsPlaying(false);
  }, [songs]);

  const handlePlayPause = (song, index) => {
    if (!song.audio) {
      console.error("❌ Missing audio URL", song);
      return;
    }

    // SAME SONG → toggle
    if (currentIndex === index) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play();
        setIsPlaying(true);
      }
      return;
    }

    // NEW SONG
    audioRef.current.pause();
    audioRef.current.currentTime = 0;
    audioRef.current.src = song.audio;
    audioRef.current.load();
    audioRef.current.play();

    setCurrentIndex(index);
    setIsPlaying(true);
  };

  if (!songs || songs.length === 0) {
    return (
      <div className="songs">
        <h3>Recommended Tracks</h3>
        <p className="hint">Detect mood to get songs 🎭</p>
      </div>
    );
  }

  return (
    <div className="songs">
      <h3>Recommended Tracks</h3>

      {/* SINGLE AUDIO PLAYER */}
      <audio ref={audioRef} />

      {songs.map((song, index) => (
        <div
  className={`song-row ${
    currentIndex === index && isPlaying ? "active" : ""
  }`}
  key={song.id || `${song.title}-${index}`}
>

          <div className="song-info">
            <p className="song-title">{song.title}</p>
            <span className="song-artist">{song.artist}</span>
          </div>

          <button
            className="icon-btn"
            onClick={() => handlePlayPause(song, index)}
          >
            {currentIndex === index && isPlaying ? (
              <FaPause />
            ) : (
              <FaPlay />
            )}
          </button>
        </div>
      ))}
    </div>
  );
};

export default MoodSongs;









