//. Global Music Player State
let isPlaying = false;
const bgMusic = document.getElementById('bgMusic');
const playBtn = document.getElementById('playBtn');
const currentSongDisplay = document.getElementById('currentSong');

// Playlist Data for Songs Page
const songs = [
    { title: "Forever Love", artist: "Romantic Ballad", src: "song.mp3", duration: "3:45" },
    { title: "You Are My Everything", artist: "Love Song", src: "song.mp3", duration: "4:12" },
    { title: "Heart Beats", artist: "Slow Jam", src: "song.mp3", duration: "3:30" },
    { title: "My Sweetheart", artist: "Dedication", src: "song.mp3", duration: "4:05" },
    { title: "Love Forever", artist: "Everlasting", src: "song.mp3", duration: "3:55" },
    { title: "Together Always", artist: "Duet", src: "song.mp3", duration: "4:20" },
    { title: "Endless Love", artist: "Classic", src: "song.mp3", duration: "3:40" },
    { title: "My Love Story", artist: "Our Song", src: "song.mp3", duration: "4:15" }
];

let currentSongIndex = 0;
const audioPlayer = document.getElementById('audioPlayer');

// Love Messages
const messages = [
    "You are my happiness 😊",
    "I love you forever ❤️",
    "You are my world 🌍",
    "My heart beats for you 💖",
    "Forever together 💑",
    "You are my everything 💝",
    "My sweetest love 🌹",
    "Always in my heart 💕",
    "My one and only 🌟",
    "Love you more each day 💗"
];

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Set current date
    displayDate();
    
    // Initialize floating hearts
    createHeart();
    
    // Setup navigation
    setupNavigation();
    
    // Setup songs page if exists
    if (document.getElementById('playlist')) {
        updatePlaylistUI();
    }
});

// Display current date
function displayDate() {
    const dateElement = document.getElementById('date');
    if (dateElement) {
        const now = new Date();
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        dateElement.textContent = now.toLocaleDateString('en-US', options);
    }
}

// Change Message
function changeMessage() {
    const messageElement = document.getElementById('message');
    if (messageElement) {
        let randomIndex = Math.floor(Math.random() * messages.length);
        messageElement.innerText = messages[randomIndex];
        
        // Add animation
        messageElement.style.animation = 'none';
        messageElement.offsetHeight; // Trigger reflow
        messageElement.style.animation = 'fadeIn 0.5s ease';
    }
}

// Toggle Music (Global)
function toggleMusic() {
    if (!bgMusic) return;
    
    if (isPlaying) {
        bgMusic.pause();
        if (playBtn) {
            playBtn.innerHTML = '<i class="fas fa-play"></i> Play Love Song';
        }
    } else {
        bgMusic.play().catch(e => console.log('Audio play failed:', e));
        if (playBtn) {
            playBtn.innerHTML = '<i class="fas fa-pause"></i> Pause Song';
        }
    }
    isPlaying = !isPlaying;
}

// Floating Hearts
function createHeart() {
    const heartsContainer = document.querySelector('.hearts');
    if (!heartsContainer) return;
    
    const heart = document.createElement("span");
    heart.innerText = getRandomHeart();
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 20 + 15 + "px";
    heart.style.animationDuration = Math.random() * 8 + 8 + "s";
    heart.style.opacity = Math.random() * 0.5 + 0.5;

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);
}

function getRandomHeart() {
    const hearts = ['💖', '💕', '💗', '💓', '💞', '💘', '❤️', '💝', '💟'];
    return hearts[Math.floor(Math.random() * hearts.length)];
}

// Start floating hearts interval
setInterval(createHeart, 500);

// Navigation Setup
function setupNavigation() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }
}

// Songs Page Functions
function playSong(index) {
    currentSongIndex = index;
    const song = songs[index];
    
    // Update audio source (using same file for demo)
    if (audioPlayer) {
        audioPlayer.src = song.src;
        audioPlayer.play().catch(e => console.log('Play failed:', e));
    }
    
    // Update UI
    const songTitle = document.getElementById('songTitle');
    const songArtist = document.getElementById('songArtist');
    const albumArt = document.getElementById('albumArt');
    
    if (songTitle) songTitle.textContent = song.title;
    if (songArtist) songArtist.textContent = song.artist;
    if (albumArt) albumArt.src = `https://picsum.photos/seed/song${index + 1}/200/200`;
    
    // Update play button
    const playPauseBtn = document.getElementById('playPauseBtn');
    if (playPauseBtn) {
        playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
    }
    
    updatePlaylistUI();
}

function playCurrentSong() {
    if (!audioPlayer) return;
    
    if (audioPlayer.paused) {
        audioPlayer.play().catch(e => console.log('Play failed:', e));
        const playPauseBtn = document.getElementById('playPauseBtn');
        if (playPauseBtn) {
            playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
        }
    } else {
        audioPlayer.pause();
        const playPauseBtn = document.getElementById('playPauseBtn');
        if (playPauseBtn) {
            playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
        }
    }
}

function prevSong() {
    currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    playSong(currentSongIndex);
}

function nextSong() {
    currentSongIndex = (currentSongIndex + 1) % songs.length;
    playSong(currentSongIndex);
}

function updatePlaylistUI() {
    const playlistItems = document.querySelectorAll('.playlist-item');
    playlistItems.forEach((item, index) => {
        if (index === currentSongIndex) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

// Update progress bar
if (audioPlayer) {
    audioPlayer.addEventListener('timeupdate', function() {
        const progressBar = document.getElementById('progressBar');
        const currentTime = document.getElementById('currentTime');
        const duration = document.getElementById('duration');
        
        if (progressBar && audioPlayer.duration) {
            const percent = (audioPlayer.currentTime / audioPlayer.duration) * 100;
            progressBar.style.width = percent + '%';
        }
        
        if (currentTime) {
            currentTime.textContent = formatTime(audioPlayer.currentTime);
        }
        
        if (duration && audioPlayer.duration) {
            duration.textContent = formatTime(audioPlayer.duration);
        }
    });
    
    // Auto play next song
    audioPlayer.addEventListener('ended', function() {
        nextSong();
    });
}

function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return mins + ':' + (secs < 10 ? '0' : '') + secs;
}

// Mobile menu close on link click
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        const navLinks = document.querySelector('.nav-links');
        if (navLinks && window.innerWidth <= 768) {
            navLinks.classList.remove('active');
        }
    });
});
