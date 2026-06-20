// Sample Playlist Data
const playlist = [
    {
        title: "Midnight Dreams",
        artist: "Luna Echo",
        duration: 240,
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        albumArt: "https://via.placeholder.com/300?text=Midnight+Dreams"
    },
    {
        title: "Summer Vibes",
        artist: "Solar Rays",
        duration: 198,
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
        albumArt: "https://via.placeholder.com/300?text=Summer+Vibes"
    },
    {
        title: "Neon Nights",
        artist: "Electric Soul",
        duration: 215,
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
        albumArt: "https://via.placeholder.com/300?text=Neon+Nights"
    },
    {
        title: "Golden Hour",
        artist: "Sunset Groove",
        duration: 187,
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
        albumArt: "https://via.placeholder.com/300?text=Golden+Hour"
    },
    {
        title: "Starlight",
        artist: "Cosmic Journey",
        duration: 223,
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
        albumArt: "https://via.placeholder.com/300?text=Starlight"
    }
];

// DOM Elements
const audio = document.getElementById('audioPlayer');
const playPauseBtn = document.getElementById('playPauseBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const progressBar = document.getElementById('progressBar');
const currentTimeEl = document.getElementById('currentTime');
const durationEl = document.getElementById('duration');
const volumeSlider = document.getElementById('volumeSlider');
const volumeValue = document.getElementById('volumeValue');
const autoplayToggle = document.getElementById('autoplayToggle');
const songTitle = document.getElementById('songTitle');
const artistName = document.getElementById('artistName');
const albumArt = document.getElementById('albumArt');
const playlistContainer = document.getElementById('playlistContainer');
const playIcon = document.getElementById('playIcon');
const pauseIcon = document.getElementById('pauseIcon');

// State Variables
let currentTrack = 0;
let isPlaying = false;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadPlaylist();
    loadTrack(0);
    setVolume();
});

// Load and display playlist
function loadPlaylist() {
    playlistContainer.innerHTML = '';
    playlist.forEach((song, index) => {
        const playlistItem = document.createElement('div');
        playlistItem.classList.add('playlist-item');
        if (index === currentTrack) {
            playlistItem.classList.add('active');
        }
        playlistItem.innerHTML = `
            <span class="playlist-item-number">${index + 1}</span>
            <div>
                <div class="playlist-item-title">${song.title}</div>
                <div class="playlist-item-artist">${song.artist}</div>
            </div>
        `;
        playlistItem.addEventListener('click', () => {
            currentTrack = index;
            loadTrack(index);
            play();
        });
        playlistContainer.appendChild(playlistItem);
    });
}

// Load track
function loadTrack(index) {
    const track = playlist[index];
    audio.src = track.url;
    songTitle.textContent = track.title;
    artistName.textContent = track.artist;
    albumArt.src = track.albumArt;
    durationEl.textContent = formatTime(track.duration);
    
    // Update active playlist item
    updatePlaylistUI();
}

// Update playlist UI
function updatePlaylistUI() {
    const items = playlistContainer.querySelectorAll('.playlist-item');
    items.forEach((item, index) => {
        item.classList.remove('active');
        if (index === currentTrack) {
            item.classList.add('active');
            item.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    });
}

// Format time (seconds to MM:SS)
function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// Play music
function play() {
    audio.play();
    isPlaying = true;
    updatePlayPauseButton();
    albumArt.classList.remove('paused');
}

// Pause music
function pause() {
    audio.pause();
    isPlaying = false;
    updatePlayPauseButton();
    albumArt.classList.add('paused');
}

// Toggle play/pause
function togglePlayPause() {
    if (isPlaying) {
        pause();
    } else {
        play();
    }
}

// Update play/pause button icon
function updatePlayPauseButton() {
    if (isPlaying) {
        playIcon.style.display = 'none';
        pauseIcon.style.display = 'block';
    } else {
        playIcon.style.display = 'block';
        pauseIcon.style.display = 'none';
    }
}

// Next track
function nextTrack() {
    currentTrack = (currentTrack + 1) % playlist.length;
    loadTrack(currentTrack);
    if (isPlaying) {
        play();
    }
}

// Previous track
function previousTrack() {
    currentTrack = (currentTrack - 1 + playlist.length) % playlist.length;
    loadTrack(currentTrack);
    if (isPlaying) {
        play();
    }
}

// Set volume
function setVolume() {
    const volume = volumeSlider.value / 100;
    audio.volume = volume;
    volumeValue.textContent = volumeSlider.value + '%';
}

// Update progress bar when audio plays
audio.addEventListener('timeupdate', () => {
    const percent = (audio.currentTime / audio.duration) * 100;
    progressBar.value = percent || 0;
    currentTimeEl.textContent = formatTime(audio.currentTime);
});

// Update progress bar when metadata is loaded
audio.addEventListener('loadedmetadata', () => {
    durationEl.textContent = formatTime(audio.duration);
});

// Handle progress bar change
progressBar.addEventListener('input', (e) => {
    const time = (e.target.value / 100) * audio.duration;
    audio.currentTime = time;
});

// Handle end of song (autoplay)
audio.addEventListener('ended', () => {
    if (autoplayToggle.checked) {
        nextTrack();
    } else {
        pause();
    }
});

// Event listeners for buttons
playPauseBtn.addEventListener('click', togglePlayPause);
nextBtn.addEventListener('click', nextTrack);
prevBtn.addEventListener('click', previousTrack);

// Volume control
volumeSlider.addEventListener('input', setVolume);

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        togglePlayPause();
    } else if (e.code === 'ArrowRight') {
        nextTrack();
    } else if (e.code === 'ArrowLeft') {
        previousTrack();
    }
});

// Initialize album art animation pause state
albumArt.classList.add('paused');
