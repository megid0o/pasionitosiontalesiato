import React, { useState, useEffect } from "react";

export default function MusicFinder() {
  const [query, setQuery] = useState("limp bizkit");
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function searchMusic(artist) {
    if (!artist.trim()) {
      setTracks([]);
      return;
    }

    const xhr = new XMLHttpRequest();
    xhr.open("GET", `https://itunes.apple.com/search?term=${encodeURIComponent(artist)}&entity=song&limit=10`);
    
    xhr.onload = () => {
      if (xhr.status === 200) {
        const json = JSON.parse(xhr.responseText);
        setTracks(json.results || []);
        setError("");
      } else {
        setError("Ошибка загрузки данных");
        setTracks([]);
      }
      setLoading(false);
    };
    
    xhr.onerror = () => {
      setError("Ошибка сети");
      setLoading(false);
      setTracks([]);
    };
    
    xhr.ontimeout = () => {
      setError("Таймаут запроса");
      setLoading(false);
      setTracks([]);
    };

    setLoading(true);
    setError("");
    xhr.send();
  }

  useEffect(() => {
    searchMusic(query);
  }, []);

  const handleSearch = () => {
    searchMusic(query);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="music-finder">
      <h2>Music Finder (AJAX)</h2>
      
      <div className="search-container">
        <input 
          value={query} 
          onChange={e => setQuery(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Введите артиста" 
        />
        <button onClick={handleSearch} disabled={loading}>
          Поиск
        </button>
      </div>

      {loading && <p className="loading">Загрузка...</p>}
      {error && <p className="error">{error}</p>}
      
      {!loading && !error && tracks.length === 0 && (
        <p className="no-results">Нет результатов</p>
      )}

      <ul className="tracks-list">
        {tracks.map(track => (
          <li key={track.trackId} className="track-item">
            <div className="track-info">
              <img src={track.artworkUrl60} alt={track.trackName} />
              <div className="track-details">
                <strong>{track.trackName}</strong>
                <br />
                <span>{track.artistName}</span>
              </div>
            </div>
            <audio controls src={track.previewUrl} className="audio-player">
              Ваш браузер не поддерживает аудио элементы.
            </audio>
          </li>
        ))}
      </ul>
    </div>
  );
}