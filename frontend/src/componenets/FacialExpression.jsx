import React, { useEffect, useRef } from "react";
import * as faceapi from "face-api.js";
import axios from "axios";
import "./FacialExpression.css";

const FacialExpression = ({ onSongsFetched }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    const loadModels = async () => {
      const MODEL_URL = "/models";
      await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
      await faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL);
      startVideo();
    };
    loadModels();
  }, []);

  const startVideo = () => {
    navigator.mediaDevices.getUserMedia({ video: true }).then((stream) => {
      videoRef.current.srcObject = stream;
    });
  };

  const detectMoodOnce = async () => {
    const detection = await faceapi
      .detectSingleFace(videoRef.current, new faceapi.TinyFaceDetectorOptions())
      .withFaceExpressions();

    if (!detection) {
      console.log("❌ No face detected");
      return;
    }

    const expressions = detection.expressions;
    const mood = Object.keys(expressions).reduce((a, b) =>
      expressions[a] > expressions[b] ? a : b
    );

    console.log("✅ Detected mood:", mood);

    try {
      const res = await axios.get(
        `http://localhost:3000/songs?mood=${mood}`
      );

      console.log("🎵 Raw API response:", res.data);

      // ✅ HANDLE BOTH BACKEND FORMATS
      const songsArray = Array.isArray(res.data)
        ? res.data
        : res.data.songs;

      console.log("🎧 Songs array:", songsArray);

      onSongsFetched(songsArray || []);
    } catch (err) {
      console.error("🔥 API ERROR:", err);
    }
  };

  return (
    <div className="mood-section">
      <h2>Live Mood Detection</h2>

      <div className="mood-card">
        <video ref={videoRef} autoPlay muted />

        <div className="mood-info">
          <p>Detect mood and play music</p>
          <button onClick={detectMoodOnce}>Start Listening</button>
        </div>
      </div>
    </div>
  );
};

export default FacialExpression;






