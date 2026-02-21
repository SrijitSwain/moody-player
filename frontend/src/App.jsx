import { useState } from "react";
import FacialExpression from "./componenets/FacialExpression";
import MoodSongs from "./componenets/MoodSongs";
import "./App.css";

function App() {
  // ✅ THIS WAS MISSING
  const [songs, setSongs] = useState([]);

  return (
    <div className="app-root">
      <div className="animated-bg" />

      <div className="app">
        <h1 className="logo">
          <span className="logo-icon">🎵</span>
          <span className="logo-text">Moody Player</span>
        </h1>

        {/* FacialExpression sends songs */}
        <FacialExpression onSongsFetched={setSongs} />

        {/* MoodSongs receives songs */}
        <MoodSongs songs={songs} />
      </div>
    </div>
  );
}

export default App;





