(() => {
    const analyzeBtn = document.getElementById('analyze-btn');
    const songInput = document.getElementById('song-input');
    const analyzerShell = document.getElementById('analyzer-shell');
    const resultSection = document.getElementById('result');
    const coverArt = document.getElementById('cover-art');
    const resultTitle = document.getElementById('result-title');
    const resultArtist = document.getElementById('result-artist');
    const moodBadge = document.getElementById('mood-badge');
    const moodStats = document.getElementById('mood-stats');
    const lyricsText = document.getElementById('lyrics-text');
    const newSearch = document.getElementById('new-search');
    const moreDetails = document.getElementById('more-details');
  
    const canvas = document.getElementById('wave-canvas');
    const ctx = canvas.getContext('2d');
    let animId = null, running = false;
  
    analyzeBtn.addEventListener('click', () => {
      const query = songInput.value.trim();
      if (!query) {
        analyzeBtn.textContent = 'Enter a song!';
        setTimeout(() => (analyzeBtn.textContent = 'Analyze Mood'), 1000);
        return;
      }
  
      startAnalyzerAnimation();
      simulateAnalyze(query);
    });
  
    newSearch.addEventListener('click', () => {
      resultSection.classList.add('hidden');
      songInput.value = '';
    });
  
    moreDetails.addEventListener('click', () => {
      alert('Detailed report feature is not yet connected to backend.');
    });
  
    function startAnalyzerAnimation() {
      analyzerShell.classList.remove('hidden');
      analyzerShell.classList.add('busy');
      running = true;
      drawWave();
    }
  
    function stopAnalyzerAnimation() {
      running = false;
      cancelAnimationFrame(animId);
      analyzerShell.classList.remove('busy');
      analyzerShell.classList.add('hidden');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  
    function drawWave() {
      const w = canvas.width, h = canvas.height;
      const now = performance.now();
      ctx.clearRect(0, 0, w, h);
  
      ctx.lineWidth = 2;
      ctx.strokeStyle = 'rgba(255,255,255,0.85)';
      ctx.beginPath();
      for (let x = 0; x < w; x += 2) {
        const y = h / 2 + Math.sin((x + now * 0.4) * 0.02) * 30;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
  
      if (running) animId = requestAnimationFrame(drawWave);
    }
  
    function simulateAnalyze(query) {
      analyzeBtn.disabled = true;
      analyzeBtn.textContent = 'Analyzing...';
  
      setTimeout(() => {
        stopAnalyzerAnimation();
  
        const features = {
          energy: Math.random(),
          danceability: Math.random(),
          tempo: 60 + Math.random() * 100,
          valence: Math.random(),
        };
  
        const lyrics = {
          snippet: 'In the night I feel alive, chasing echoes of our song...',
          emotions: { joy: Math.random(), sadness: Math.random(), anger: Math.random() },
        };
  
        const mood = decideMood(features, lyrics);
  
        showResult({
          title: query,
          artist: 'Unknown Artist',
          cover: null,
          features,
          lyrics,
          mood,
        });
  
        analyzeBtn.disabled = false;
        analyzeBtn.textContent = 'Analyze Mood';
      }, 2500);
    }
  
    function decideMood(features, lyrics) {
      const score = features.valence * 0.7 + (lyrics.emotions.joy || 0) * 0.3;
      if (score > 0.7) return { label: 'Happy', confidence: Math.round(score * 100) };
      if (score > 0.45) return { label: 'Calm', confidence: Math.round(score * 100) };
      if (features.energy > 0.7) return { label: 'Energetic', confidence: Math.round(features.energy * 100) };
      if (lyrics.emotions.sadness > 0.6) return { label: 'Sad', confidence: Math.round(lyrics.emotions.sadness * 100) };
      return { label: 'Reflective', confidence: Math.round(score * 100) };
    }
  
    function showResult({ title, artist, features, lyrics, mood }) {
      resultTitle.textContent = title;
      resultArtist.textContent = artist;
      moodBadge.textContent = `${mood.label} • ${mood.confidence}%`;
      coverArt.textContent = '🎵';
  
      moodStats.innerHTML = '';
      const stats = [
        { k: 'Energy', v: features.energy },
        { k: 'Valence', v: features.valence },
        { k: 'Danceability', v: features.danceability },
        { k: 'Tempo', v: features.tempo / 200 },
      ];
  
      stats.forEach((s) => {
        const row = document.createElement('div');
        row.className = 'stat';
        const lbl = document.createElement('div');
        lbl.className = 'label';
        lbl.textContent = s.k;
        const bar = document.createElement('div');
        bar.className = 'bar';
        const i = document.createElement('i');
        i.style.width = Math.round(s.v * 100) + '%';
        bar.appendChild(i);
        row.appendChild(lbl);
        row.appendChild(bar);
        moodStats.appendChild(row);
      });
  
      lyricsText.textContent = lyrics.snippet;
      resultSection.classList.remove('hidden');
    }
  })();
  