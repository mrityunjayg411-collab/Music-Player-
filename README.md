# 🎵 Music Player

A fully functional music player interface built with HTML, CSS, and JavaScript with all requested features and bonuses.

## ✨ Features

### Core Features
- ▶️ **Play/Pause Control** - Start and pause music playback
- ⏭️ **Next Track** - Skip to the next song in the playlist
- ⏮️ **Previous Track** - Go back to the previous song
- 📊 **Progress Bar** - Visual progress indicator with seek functionality
- 🔊 **Volume Control** - Adjustable volume slider (0-100%)
- 🎵 **Song Information** - Displays current song title and artist
- ⏱️ **Time Display** - Shows current time and total duration

### Bonus Features
- 📋 **Playlist Management** - Browse and select songs from the playlist
- 🔄 **Autoplay** - Automatically play next song when current finishes
- 🎨 **Album Art Display** - Visual representation of each track
- ✨ **Rotating Animation** - Album art spins when playing

## 📁 Project Structure

```
Music Player/
├── index.html      # Main HTML file
├── style.css       # Styling and animations
├── script.js       # JavaScript functionality
└── README.md       # Documentation
```

## 🚀 How to Use

1. **Open the Player**
   - Open `index.html` in your web browser

2. **Play Music**
   - Click the play button or press **Space** to start playback
   - Click again to pause

3. **Navigate Tracks**
   - Use **Next** (▶️) and **Previous** (⏮️) buttons
   - Or use **Arrow Keys**: ← (previous), → (next)
   - Click on any song in the playlist to play it directly

4. **Control Progress**
   - Click or drag the progress bar to seek to a specific time
   - View current time and total duration

5. **Adjust Volume**
   - Use the volume slider to adjust playback volume
   - Volume percentage is displayed next to the slider

6. **Enable Autoplay**
   - Check the "Autoplay" checkbox to automatically play the next song when current finishes
   - Uncheck to manually control track progression

7. **Browse Playlist**
   - The playlist shows all 5 sample songs
   - Currently playing song is highlighted in blue
   - Scroll through the list to see all tracks

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| **Space** | Play/Pause |
| **→** (Right Arrow) | Next Track |
| **←** (Left Arrow) | Previous Track |

## 🎨 Design Features

- **Modern UI** - Clean and intuitive interface
- **Gradient Background** - Purple gradient for visual appeal
- **Responsive Design** - Works on mobile and desktop devices
- **Smooth Animations** - Spinning album art, button transitions
- **Dark Theme Elements** - Easy on the eyes with proper contrast

## 🎵 Sample Playlist

The player comes with 5 sample tracks from [SoundHelix](https://www.soundhelix.com/):

1. Midnight Dreams - Luna Echo (4:00)
2. Summer Vibes - Solar Rays (3:18)
3. Neon Nights - Electric Soul (3:35)
4. Golden Hour - Sunset Groove (3:07)
5. Starlight - Cosmic Journey (3:43)

## 🛠️ Customization

### Add Your Own Songs

To add your own songs, modify the `playlist` array in `script.js`:

```javascript
const playlist = [
    {
        title: "Your Song Title",
        artist: "Your Artist Name",
        duration: 240,  // duration in seconds
        url: "path/to/your/song.mp3",
        albumArt: "path/to/album/art.jpg"
    },
    // Add more songs...
];
```

### Customize Colors

Modify the color variables in `style.css`:
- Primary color: `#667eea`
- Secondary color: `#764ba2`
- Update gradient backgrounds as needed

## 📝 Notes

- The player uses sample audio from SoundHelix for demonstration
- Volume persists during the session
- Playlist tracks are displayed dynamically
- Current track is highlighted in the playlist

## 🔗 Browser Compatibility

- Chrome/Edge (Latest)
- Firefox (Latest)
- Safari (Latest)
- Mobile browsers with audio support

Enjoy your music! 🎧
