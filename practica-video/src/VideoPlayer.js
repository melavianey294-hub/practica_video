import React, { useRef, useState } from 'react';
import videoDemo from './assets/video.mp4';

function VideoPlayer() {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const playVideo = () => {
    videoRef.current.play();
    setIsPlaying(true);
  };

    const pauseVideo = () => {
    videoRef.current.pause();
    setIsPlaying(false);
  };

  const restartVideo = () => {
    videoRef.current.currentTime = 0;
    videoRef.current.play();
    setIsPlaying(true);
  };

   return (
    <div
      style={{
        textAlign: 'center',
        marginTop: '30px',
        backgroundColor: '#f4f4f4',
        padding: '20px',
        borderRadius: '10px',
        width: '80%',
        margin: '30px auto',
        boxShadow: '0 4px 8px rgba(0,0,0,0.2)'
      }}
    >
         <h1>Reproductor de Video en React</h1>

      <video
        ref={videoRef}
        width="700"
        controls
        style={{ borderRadius: '10px' }}
      >
        <source src={videoDemo} type="video/mp4" />
        Tu navegador no soporta el video.
      </video>

       <div style={{ marginTop: '20px' }}>
        <button onClick={playVideo} style={{ marginRight: '10px' }}>
          Reproducir
        </button>

        <button onClick={pauseVideo} style={{ marginRight: '10px' }}>
          Pausar
        </button>

        <button onClick={restartVideo}>
          Reiniciar
        </button>
      </div>

 <p style={{ marginTop: '15px', fontWeight: 'bold' }}>
        Estado: {isPlaying ? 'Reproduciendo video' : 'Video pausado'}
      </p>
    </div>
  );
}

export default VideoPlayer;