document.addEventListener('DOMContentLoaded', function() {
    // Sound data - 50+ free sounds!
    const sounds = [
        // Internet Culture
        { id: 1, name: "TikTok Voice", icon: "📱", category: "internet", file: "https://assets.mixkit.co/sfx/preview/mixkit-robot-voice-says-welcome-2145.mp3" },
        { id: 2, name: "Vine Boom", icon: "💥", category: "internet", file: "https://assets.mixkit.co/sfx/preview/mixkit-explosion-impact-1684.mp3" },
        { id: 3, name: "Discord Ping", icon: "💬", category: "internet", file: "https://assets.mixkit.co/sfx/preview/mixkit-positive-interface-beep-221.mp3" },
        { id: 4, name: "YouTube Intro", icon: "▶️", category: "internet", file: "https://assets.mixkit.co/sfx/preview/mixkit-game-show-suspense-waiting-668.mp3" },
        { id: 5, name: "Twitter Notification", icon: "🐦", category: "internet", file: "https://assets.mixkit.co/sfx/preview/mixkit-software-interface-start-2574.mp3" },
        
        // Retro Tech
        { id: 6, name: "Windows XP Error", icon: "💻", category: "retro", file: "https://assets.mixkit.co/sfx/preview/mixkit-windows-10-error-2148.mp3" },
        { id: 7, name: "Dial-up Internet", icon: "📶", category: "retro", file: "https://assets.mixkit.co/sfx/preview/mixkit-modem-dial-up-2580.mp3" },
        { id: 8, name: "AOL Mail", icon: "✉️", category: "retro", file: "https://assets.mixkit.co/sfx/preview/mixkit-retro-game-notification-212.mp3" },
        { id: 9, name: "Old Camera", icon: "📷", category: "retro", file: "https://assets.mixkit.co/sfx/preview/mixkit-camera-shutter-click-1131.mp3" },
        { id: 10, name: "CRT TV Static", icon: "📺", category: "retro", file: "https://assets.mixkit.co/sfx/preview/mixkit-static-television-noise-1250.mp3" },
        
        // Cartoon
        { id: 11, name: "Cartoon Bonk", icon: "🤕", category: "cartoon", file: "https://assets.mixkit.co/sfx/preview/mixkit-funny-fart-with-reverb-1761.mp3" },
        { id: 12, name: "Wilhelm Scream", icon: "😱", category: "cartoon", file: "https://assets.mixkit.co/sfx/preview/mixkit-scream-horror-2060.mp3" },
        { id: 13, name: "Boing", icon: "🎪", category: "cartoon", file: "https://assets.mixkit.co/sfx/preview/mixkit-funny-cartoon-jump-1123.mp3" },
        { id: 14, name: "Slide Whistle", icon: "📯", category: "cartoon", file: "https://assets.mixkit.co/sfx/preview/mixkit-funny-whistle-fall-1760.mp3" },
        { id: 15, name: "Pop", icon: "🎈", category: "cartoon", file: "https://assets.mixkit.co/sfx/preview/mixkit-balloon-pop-1944.mp3" },
        
        // Gaming
        { id: 16, name: "Minecraft Oof", icon: "⛏️", category: "gaming", file: "https://assets.mixkit.co/sfx/preview/mixkit-arcade-game-jump-coin-216.mp3" },
        { id: 17, name: "Mario Jump", icon: "🍄", category: "gaming", file: "https://assets.mixkit.co/sfx/preview/mixkit-quick-jump-arcade-game-239.mp3" },
        { id: 18, name: "Pacman Waka", icon: "👻", category: "gaming", file: "https://assets.mixkit.co/sfx/preview/mixkit-arcade-game-jump-coin-216.mp3" },
        { id: 19, name: "8-bit Coin", icon: "🪙", category: "gaming", file: "https://assets.mixkit.co/sfx/preview/mixkit-unlock-game-notification-253.mp3" },
        { id: 20, name: "Game Over", icon: "🎮", category: "gaming", file: "https://assets.mixkit.co/sfx/preview/mixkit-retro-arcade-lose-2027.mp3" },
        
        // ASMR
        { id: 21, name: "ASMR Tapping", icon: "👆", category: "asmr", file: "https://assets.mixkit.co/sfx/preview/mixkit-typing-on-computer-keyboard-1386.mp3" },
        { id: 22, name: "ASMR Crunch", icon: "🍪", category: "asmr", file: "https://assets.mixkit.co/sfx/preview/mixkit-crunchy-bites-2226.mp3" },
        { id: 23, name: "Rain Sounds", icon: "🌧️", category: "asmr", file: "https://assets.mixkit.co/sfx/preview/mixkit-rain-loop-1246.mp3" },
        { id: 24, name: "Fire Crackle", icon: "🔥", category: "asmr", file: "https://assets.mixkit.co/sfx/preview/mixkit-campfire-crackles-1330.mp3" },
        { id: 25, name: "Ocean Waves", icon: "🌊", category: "asmr", file: "https://assets.mixkit.co/sfx/preview/mixkit-ocean-waves-loop-1248.mp3" },
        
        // Memes
        { id: 26, name: "Sad Violin", icon: "🎻", category: "memes", file: "https://assets.mixkit.co/sfx/preview/mixkit-sad-violin-1721.mp3" },
        { id: 27, name: "Cricket Sounds", icon: "🦗", category: "memes", file: "https://assets.mixkit.co/sfx/preview/mixkit-crickets-and-insects-in-the-wild-1257.mp3" },
        { id: 28, name: "Dramatic Sound", icon: "🎭", category: "memes", file: "https://assets.mixkit.co/sfx/preview/mixkit-dramatic-orchestra-transition-1687.mp3" },
        { id: 29, name: "Air Horn", icon: "📯", category: "memes", file: "https://assets.mixkit.co/sfx/preview/mixkit-air-horn-688.mp3" },
        { id: 30, name: "Record Scratch", icon: "💿", category: "memes", file: "https://assets.mixkit.co/sfx/preview/mixkit-vinyl-record-scratch-1730.mp3" },
        
        // Animals
        { id: 31, name: "Dog Bark", icon: "🐕", category: "animals", file: "https://assets.mixkit.co/sfx/preview/mixkit-dog-barking-twice-1126.mp3" },
        { id: 32, name: "Cat Meow", icon: "🐈", category: "animals", file: "https://assets.mixkit.co/sfx/preview/mixkit-cat-meow-1187.mp3" },
        { id: 33, name: "Cow Moo", icon: "🐄", category: "animals", file: "https://assets.mixkit.co/sfx/preview/mixkit-cow-moo-1186.mp3" },
        { id: 34, name: "Rooster", icon: "🐓", category: "animals", file: "https://assets.mixkit.co/sfx/preview/mixkit-rooster-crowing-1214.mp3" },
        { id: 35, name: "Owl Hoot", icon: "🦉", category: "animals", file: "https://assets.mixkit.co/sfx/preview/mixkit-owl-hooting-1213.mp3" },
        
        // Instruments
        { id: 36, name: "Piano Note", icon: "🎹", category: "instruments", file: "https://assets.mixkit.co/sfx/preview/mixkit-piano-key-falling-1491.mp3" },
        { id: 37, name: "Guitar Strum", icon: "🎸", category: "instruments", file: "https://assets.mixkit.co/sfx/preview/mixkit-guitar-string-strum-2250.mp3" },
        { id: 38, name: "Drum Roll", icon: "🥁", category: "instruments", file: "https://assets.mixkit.co/sfx/preview/mixkit-drum-roll-1854.mp3" },
        { id: 39, name: "Trumpet", icon: "🎺", category: "instruments", file: "https://assets.mixkit.co/sfx/preview/mixkit-trumpet-fanfare-2293.mp3" },
        { id: 40, name: "Xylophone", icon: "🎼", category: "instruments", file: "https://assets.mixkit.co/sfx/preview/mixkit-xylophone-tone-2354.mp3" },
        
        // Additional sounds
        { id: 41, name: "Door Creak", icon: "🚪", category: "asmr", file: "https://assets.mixkit.co/sfx/preview/mixkit-door-creak-1127.mp3" },
        { id: 42, name: "Alarm Clock", icon: "⏰", category: "memes", file: "https://assets.mixkit.co/sfx/preview/mixkit-alarm-digital-clock-beep-989.mp3" },
        { id: 43, name: "Cash Register", icon: "💰", category: "memes", file: "https://assets.mixkit.co/sfx/preview/mixkit-cash-register-ding-1093.mp3" },
        { id: 44, name: "Sword Draw", icon: "⚔️", category: "gaming", file: "https://assets.mixkit.co/sfx/preview/mixkit-sword-swoosh-1487.mp3" },
        { id: 45, name: "Magic Spell", icon: "✨", category: "cartoon", file: "https://assets.mixkit.co/sfx/preview/mixkit-magic-spell-676.mp3" },
        { id: 46, name: "Thunder", icon: "⚡", category: "asmr", file: "https://assets.mixkit.co/sfx/preview/mixkit-thunder-strike-1680.mp3" },
        { id: 47, name: "Toilet Flush", icon: "🚽", category: "memes", file: "https://assets.mixkit.co/sfx/preview/mixkit-toilet-flush-1493.mp3" },
        { id: 48, name: "Car Horn", icon: "🚗", category: "memes", file: "https://assets.mixkit.co/sfx/preview/mixkit-car-horn-718.mp3" },
        { id: 49, name: "Bell Ring", icon: "🔔", category: "cartoon", file: "https://assets.mixkit.co/sfx/preview/mixkit-bell-notification-933.mp3" },
        { id: 50, name: "Sci-fi Beep", icon: "👾", category: "retro", file: "https://assets.mixkit.co/sfx/preview/mixkit-sci-fi-beep-903.mp3" }
    ];

    // DOM elements
    const soundGrid = document.getElementById('sound-grid');
    const searchInput = document.getElementById('search');
    const categoryFilter = document.getElementById('category-filter');
    const toggleFavoritesBtn = document.getElementById('toggle-favorites');
    const shareModal = document.getElementById('share-modal');
    const shareUrlInput = document.getElementById('share-url');
    const copyBtn = document.getElementById('copy-btn');
    const closeButtons = document.querySelectorAll('.close');

    // State
    let showFavorites = false;
    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    let currentAudio = null;

    // Initialize
    renderSounds(sounds);

    // Event listeners
    searchInput.addEventListener('input', filterSounds);
    categoryFilter.addEventListener('change', filterSounds);
    toggleFavoritesBtn.addEventListener('click', toggleFavorites);
    copyBtn.addEventListener('click', copyShareUrl);
    
    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            this.closest('.modal').style.display = 'none';
        });
    });

    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target.classList.contains('modal')) {
            event.target.style.display = 'none';
        }
    });

    // Functions
    function renderSounds(soundArray) {
        soundGrid.innerHTML = '';
        
        soundArray.forEach(sound => {
            const isFavorite = favorites.includes(sound.id);

            const soundElement = document.createElement('div');
            soundElement.className = 'sound-btn';
            soundElement.innerHTML = `
                <div class="icon">${sound.icon}</div>
                <div class="name">${sound.name}</div>
                <div class="category">${sound.category}</div>
                <div class="favorite ${isFavorite ? 'active' : ''}" data-id="${sound.id}">⭐</div>
            `;
            
            soundElement.addEventListener('click', () => playSound(sound));
            soundElement.addEventListener('contextmenu', (e) => {
                e.preventDefault();
                openShareModal(sound);
            });
            
            soundGrid.appendChild(soundElement);
        });

        // Add favorite event listeners
        document.querySelectorAll('.favorite').forEach(star => {
            star.addEventListener('click', function(e) {
                e.stopPropagation();
                toggleFavorite(parseInt(this.dataset.id));
            });
        });
    }

    function playSound(sound) {
        // Stop any currently playing audio
        if (currentAudio) {
            currentAudio.pause();
            currentAudio.currentTime = 0;
        }
        
        currentAudio = new Audio(sound.file);
        currentAudio.play().catch(e => console.log("Audio play failed:", e));
    }

    function toggleFavorite(soundId) {
        const index = favorites.indexOf(soundId);
        if (index === -1) {
            favorites.push(soundId);
        } else {
            favorites.splice(index, 1);
        }
        localStorage.setItem('favorites', JSON.stringify(favorites));
        renderSounds(getFilteredSounds());
    }

    function toggleFavorites() {
        showFavorites = !showFavorites;
        toggleFavoritesBtn.textContent = showFavorites ? "Show All Sounds" : "⭐ Show Favorites";
        filterSounds();
    }

    function filterSounds() {
        const searchTerm = searchInput.value.toLowerCase();
        const category = categoryFilter.value;
        
        let filteredSounds = sounds.filter(sound => {
            const matchesSearch = sound.name.toLowerCase().includes(searchTerm);
            const matchesCategory = category === 'all' || sound.category === category;
            const matchesFavorites = !showFavorites || favorites.includes(sound.id);
            return matchesSearch && matchesCategory && matchesFavorites;
        });
        
        renderSounds(filteredSounds);
    }

    function getFilteredSounds() {
        const searchTerm = searchInput.value.toLowerCase();
        const category = categoryFilter.value;
        
        return sounds.filter(sound => {
            const matchesSearch = sound.name.toLowerCase().includes(searchTerm);
            const matchesCategory = category === 'all' || sound.category === category;
            const matchesFavorites = !showFavorites || favorites.includes(sound.id);
            return matchesSearch && matchesCategory && matchesFavorites;
        });
    }

    function openShareModal(sound) {
        const url = `${window.location.origin}${window.location.pathname}?sound=${sound.id}`;
        shareUrlInput.value = url;
        shareModal.style.display = 'block';
    }

    function copyShareUrl() {
        shareUrlInput.select();
        document.execCommand('copy');
        copyBtn.textContent = '✓ Copied!';
        setTimeout(() => {
            copyBtn.textContent = '📋 Copy';
        }, 2000);
    }

    // Check URL for sound parameter
    const urlParams = new URLSearchParams(window.location.search);
    const soundId = urlParams.get('sound');
    if (soundId) {
        const soundToPlay = sounds.find(s => s.id === parseInt(soundId));
        if (soundToPlay) {
            playSound(soundToPlay);
        }
    }

    // Preload sounds
    function preloadSounds() {
        sounds.forEach(sound => {
            new Audio(sound.file).load();
        });
    }

    // Start preloading after initial render
    setTimeout(preloadSounds, 1000);
});