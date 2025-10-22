// Global state
let currentMode = 'tv';
let isPlaying = false;
let isDragging = false;
let currentVolume = 70;
let userPreferences = {
    skipIntro: false,
    preferredVolume: 70,
    captionsOn: false,
    favoriteChannels: [],
    viewingHistory: []
};

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    initializeFloatingOrb();
    initializeContextSwitcher();
    initializePlaybackControls();
    initializeVolumeControls();
    initializeTVMode();
    initializeSportsMode();
    initializeMusicMode();
    initializeGamingMode();
    loadUserPreferences();
    showLearningIndicator();
});

// Floating Orb functionality
function initializeFloatingOrb() {
    const orb = document.getElementById('floatingOrb');
    let startX, startY, initialX, initialY;
    
    // Touch events for mobile
    orb.addEventListener('touchstart', startDrag, { passive: false });
    orb.addEventListener('touchmove', drag, { passive: false });
    orb.addEventListener('touchend', endDrag);
    
    // Mouse events for desktop
    orb.addEventListener('mousedown', startDrag);
    document.addEventListener('mousemove', drag);
    document.addEventListener('mouseup', endDrag);
    
    function startDrag(e) {
        e.preventDefault();
        isDragging = true;
        
        const touch = e.touches ? e.touches[0] : e;
        startX = touch.clientX;
        startY = touch.clientY;
        
        const rect = orb.getBoundingClientRect();
        initialX = rect.left;
        initialY = rect.top;
        
        orb.style.transition = 'none';
    }
    
    function drag(e) {
        if (!isDragging) return;
        e.preventDefault();
        
        const touch = e.touches ? e.touches[0] : e;
        const deltaX = touch.clientX - startX;
        const deltaY = touch.clientY - startY;
        
        const newX = initialX + deltaX;
        const newY = initialY + deltaY;
        
        // Keep orb within viewport
        const maxX = window.innerWidth - orb.offsetWidth;
        const maxY = window.innerHeight - orb.offsetHeight;
        
        orb.style.left = Math.max(0, Math.min(newX, maxX)) + 'px';
        orb.style.top = Math.max(0, Math.min(newY, maxY)) + 'px';
        orb.style.right = 'auto';
    }
    
    function endDrag() {
        isDragging = false;
        orb.style.transition = '';
    }
    
    // Orb play/pause button
    const orbPlayPause = document.getElementById('orbPlayPause');
    orbPlayPause.addEventListener('click', (e) => {
        if (!isDragging) {
            e.stopPropagation();
            togglePlayPause();
        }
    });
}

// Context Switcher
function initializeContextSwitcher() {
    const contextBtns = document.querySelectorAll('.context-btn');
    const modes = document.querySelectorAll('.remote-mode');
    
    contextBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const context = btn.dataset.context;
            switchContext(context);
            
            // Update active states
            contextBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Track user preference
            trackUserAction('contextSwitch', context);
        });
    });
}

function switchContext(context) {
    const modes = document.querySelectorAll('.remote-mode');
    const orb = document.getElementById('floatingOrb');
    
    modes.forEach(mode => {
        mode.classList.remove('active');
    });
    
    document.getElementById(`${context}Mode`).classList.add('active');
    currentMode = context;
    
    // Update orb gradient based on context
    const gradients = {
        tv: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        sports: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        music: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        gaming: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
    };
    
    orb.style.background = gradients[context];
    
    // Animate transition
    animateContextSwitch();
}

function animateContextSwitch() {
    const container = document.getElementById('remoteContainer');
    container.style.opacity = '0';
    container.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        container.style.transition = 'all 0.5s ease';
        container.style.opacity = '1';
        container.style.transform = 'translateY(0)';
    }, 100);
}

// Playback Controls
function initializePlaybackControls() {
    const playPauseBtns = document.querySelectorAll('.play-pause');
    
    playPauseBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            togglePlayPause();
        });
    });
    
    // Rewind/Forward buttons
    document.querySelectorAll('.rewind').forEach(btn => {
        btn.addEventListener('click', () => {
            trackUserAction('rewind', currentMode);
            showLearningIndicator('Learning skip preferences...');
        });
    });
    
    document.querySelectorAll('.forward').forEach(btn => {
        btn.addEventListener('click', () => {
            trackUserAction('forward', currentMode);
            showLearningIndicator('Learning skip preferences...');
        });
    });
}

function togglePlayPause() {
    isPlaying = !isPlaying;
    updatePlayPauseButtons();
    trackUserAction('playPause', isPlaying);
}

function updatePlayPauseButtons() {
    const playIcons = document.querySelectorAll('.play-icon');
    const pauseIcons = document.querySelectorAll('.pause-icon');
    
    playIcons.forEach(icon => {
        icon.style.display = isPlaying ? 'none' : 'block';
    });
    
    pauseIcons.forEach(icon => {
        icon.style.display = isPlaying ? 'block' : 'none';
    });
}

// Volume Controls
function initializeVolumeControls() {
    const volumeSliders = document.querySelectorAll('input[type="range"]');
    
    volumeSliders.forEach(slider => {
        if (slider.id === 'orbVolume' || slider.classList.contains('volume-slider')) {
            slider.addEventListener('input', (e) => {
                currentVolume = e.target.value;
                updateAllVolumeSliders(currentVolume);
                userPreferences.preferredVolume = currentVolume;
                saveUserPreferences();
            });
        }
    });
}

function updateAllVolumeSliders(value) {
    document.getElementById('orbVolume').value = value;
    document.querySelectorAll('.volume-slider').forEach(slider => {
        slider.value = value;
    });
}

// TV Mode specific functions
function initializeTVMode() {
    // Timeline slider
    const timelineSlider = document.querySelector('.timeline-slider');
    if (timelineSlider) {
        timelineSlider.addEventListener('input', (e) => {
            const currentTime = document.querySelector('.current-time');
            const totalMinutes = 58; // Example total duration
            const currentMinutes = Math.floor((e.target.value / 100) * totalMinutes);
            currentTime.textContent = `${currentMinutes}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`;
        });
    }
    
    // Feature buttons
    document.querySelectorAll('.tv-controls .feature-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const feature = btn.querySelector('span').textContent;
            
            if (feature === 'Skip Intro') {
                userPreferences.skipIntro = true;
                saveUserPreferences();
                showLearningIndicator('Will automatically skip intros');
            } else if (feature === 'Captions') {
                btn.classList.toggle('active');
                userPreferences.captionsOn = btn.classList.contains('active');
                saveUserPreferences();
            }
            
            trackUserAction('tvFeature', feature);
        });
    });
}

// Sports Mode specific functions
function initializeSportsMode() {
    const replaySlider = document.querySelector('.replay-range');
    const replayTime = document.querySelector('.replay-time');
    
    if (replaySlider) {
        replaySlider.addEventListener('input', (e) => {
            if (e.target.value == 0) {
                replayTime.textContent = 'Live';
            } else {
                replayTime.textContent = `-${e.target.value}s`;
            }
        });
    }
    
    // Simulate live score updates
    if (currentMode === 'sports') {
        setInterval(() => {
            if (Math.random() > 0.7) {
                const scores = document.querySelectorAll('.team-score');
                const randomTeam = Math.floor(Math.random() * 2);
                const currentScore = parseInt(scores[randomTeam].textContent);
                scores[randomTeam].textContent = currentScore + Math.floor(Math.random() * 3) + 1;
            }
        }, 10000);
    }
}

// Music Mode specific functions
function initializeMusicMode() {
    const musicSlider = document.querySelector('.music-slider');
    if (musicSlider) {
        musicSlider.addEventListener('input', (e) => {
            const current = document.querySelector('.music-mode .current');
            const totalSeconds = 355; // 5:55 in seconds
            const currentSeconds = Math.floor((e.target.value / 100) * totalSeconds);
            const minutes = Math.floor(currentSeconds / 60);
            const seconds = currentSeconds % 60;
            current.textContent = `${minutes}:${String(seconds).padStart(2, '0')}`;
        });
    }
    
    // Music control buttons
    document.querySelectorAll('.music-controls .control-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            if (this.classList.contains('shuffle')) {
                this.classList.toggle('active');
            } else if (this.classList.contains('repeat')) {
                this.classList.toggle('active');
            }
        });
    });
}

// Gaming Mode specific functions
function initializeGamingMode() {
    const joystick = document.querySelector('.joystick-stick');
    const joystickBase = document.querySelector('.joystick-base');
    
    if (joystick && joystickBase) {
        let isDraggingJoystick = false;
        
        joystick.addEventListener('mousedown', startJoystickDrag);
        joystick.addEventListener('touchstart', startJoystickDrag, { passive: false });
        
        function startJoystickDrag(e) {
            e.preventDefault();
            isDraggingJoystick = true;
            joystick.style.cursor = 'grabbing';
        }
        
        document.addEventListener('mousemove', moveJoystick);
        document.addEventListener('touchmove', moveJoystick, { passive: false });
        
        function moveJoystick(e) {
            if (!isDraggingJoystick) return;
            e.preventDefault();
            
            const rect = joystickBase.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            
            const touch = e.touches ? e.touches[0] : e;
            let deltaX = touch.clientX - centerX;
            let deltaY = touch.clientY - centerY;
            
            // Limit movement to circle
            const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
            const maxDistance = rect.width / 2 - 30;
            
            if (distance > maxDistance) {
                deltaX = (deltaX / distance) * maxDistance;
                deltaY = (deltaY / distance) * maxDistance;
            }
            
            joystick.style.transform = `translate(calc(-50% + ${deltaX}px), calc(-50% + ${deltaY}px))`;
        }
        
        document.addEventListener('mouseup', endJoystickDrag);
        document.addEventListener('touchend', endJoystickDrag);
        
        function endJoystickDrag() {
            if (isDraggingJoystick) {
                isDraggingJoystick = false;
                joystick.style.cursor = 'grab';
                joystick.style.transform = 'translate(-50%, -50%)';
            }
        }
    }
    
    // Game buttons
    document.querySelectorAll('.game-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            this.style.transform = 'scale(0.8)';
            setTimeout(() => {
                this.style.transform = '';
            }, 100);
        });
    });
    
    // Simulate latency updates
    setInterval(() => {
        if (currentMode === 'gaming') {
            const latencySpan = document.querySelector('.latency');
            if (latencySpan) {
                const latency = Math.floor(Math.random() * 20) + 5;
                latencySpan.textContent = `${latency}ms`;
                latencySpan.parentElement.style.color = latency < 20 ? 'var(--accent-green)' : 'var(--accent-orange)';
            }
        }
    }, 3000);
}

// User Preferences and Learning System
function loadUserPreferences() {
    const saved = localStorage.getItem('userPreferences');
    if (saved) {
        userPreferences = JSON.parse(saved);
        applyUserPreferences();
    }
}

function saveUserPreferences() {
    localStorage.setItem('userPreferences', JSON.stringify(userPreferences));
}

function applyUserPreferences() {
    // Apply volume preference
    updateAllVolumeSliders(userPreferences.preferredVolume);
    
    // Apply captions preference
    if (userPreferences.captionsOn) {
        document.querySelectorAll('.feature-btn').forEach(btn => {
            if (btn.querySelector('span')?.textContent === 'Captions') {
                btn.classList.add('active');
            }
        });
    }
}

function trackUserAction(action, data) {
    // Simple tracking for learning system
    if (!userPreferences.viewingHistory) {
        userPreferences.viewingHistory = [];
    }
    
    userPreferences.viewingHistory.push({
        action: action,
        data: data,
        timestamp: new Date().getTime()
    });
    
    // Keep only last 100 actions
    if (userPreferences.viewingHistory.length > 100) {
        userPreferences.viewingHistory = userPreferences.viewingHistory.slice(-100);
    }
    
    saveUserPreferences();
}

function showLearningIndicator(text = 'Learning your preferences...') {
    const indicator = document.getElementById('learningIndicator');
    const textElement = indicator.querySelector('.learning-text');
    
    textElement.textContent = text;
    indicator.classList.add('show');
    
    setTimeout(() => {
        indicator.classList.remove('show');
    }, 3000);
}

// Initialize with a welcome learning message
setTimeout(() => {
    showLearningIndicator('Adapting to your viewing habits...');
}, 1000);