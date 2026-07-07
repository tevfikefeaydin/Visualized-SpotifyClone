// Sample data
const sampleTracks = [
  { id: 1, name: "Blinding Lights", artist: "The Weeknd", duration: "3:20", image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop&q=80" },
  { id: 2, name: "Shape of You", artist: "Ed Sheeran", duration: "3:53", image: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=200&h=200&fit=crop&q=80" },
  { id: 3, name: "Bad Guy", artist: "Billie Eilish", duration: "3:14", image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=200&h=200&fit=crop&q=80" },
  { id: 4, name: "Levitating", artist: "Dua Lipa", duration: "3:23", image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&h=200&fit=crop&q=80" },
  { id: 5, name: "Watermelon Sugar", artist: "Harry Styles", duration: "2:54", image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop&q=80" },
  { id: 6, name: "Drivers License", artist: "Olivia Rodrigo", duration: "4:02", image: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=200&h=200&fit=crop&q=80" },
  { id: 7, name: "Good 4 U", artist: "Olivia Rodrigo", duration: "2:58", image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=200&h=200&fit=crop&q=80" },
  { id: 8, name: "Industry Baby", artist: "Lil Nas X", duration: "3:32", image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&h=200&fit=crop&q=80" },
];

const samplePlaylists = {
  1: [
    { id: 1, name: "Blinding Lights", artist: "The Weeknd", duration: "3:20", image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop&q=80" },
    { id: 2, name: "Shape of You", artist: "Ed Sheeran", duration: "3:53", image: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=200&h=200&fit=crop&q=80" },
    { id: 3, name: "Bad Guy", artist: "Billie Eilish", duration: "3:14", image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=200&h=200&fit=crop&q=80" },
  ],
  2: [
    { id: 4, name: "Levitating", artist: "Dua Lipa", duration: "3:23", image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&h=200&fit=crop&q=80" },
    { id: 5, name: "Watermelon Sugar", artist: "Harry Styles", duration: "2:54", image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop&q=80" },
  ],
  3: [
    { id: 6, name: "Drivers License", artist: "Olivia Rodrigo", duration: "4:02", image: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=200&h=200&fit=crop&q=80" },
    { id: 7, name: "Good 4 U", artist: "Olivia Rodrigo", duration: "2:58", image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=200&h=200&fit=crop&q=80" },
  ],
  4: [
    { id: 8, name: "Industry Baby", artist: "Lil Nas X", duration: "3:32", image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&h=200&fit=crop&q=80" },
  ]
};

const samplePlaylistNames = {
  1: "Today's Top Hits",
  2: "Chill Hits",
  3: "Indie Mix",
  4: "Electronic Focus"
};

// App state
let currentTrack = null;
let isPlaying = false;
let currentPlaylist = [];
let currentTrackIndex = 0;
let isShuffled = false;
let repeatMode = 0; // 0: no repeat, 1: repeat all, 2: repeat one
let userPlaylists = [];
let likedTracks = [];
let recentlyPlayed = [];
let currentTrackSeconds = 0;
let currentProgress = 0;
let progressIntervalId = null;
let isMuted = false;
let volumeBeforeMute = 50;

// DOM elements
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
const resultsTitle = document.getElementById('resultsTitle');
const tracksList = document.getElementById('tracksList');
const featuredSection = document.getElementById('featuredSection');
const playlistsSection = document.getElementById('playlistsSection');
const librarySection = document.getElementById('librarySection');
const libraryGrid = document.getElementById('libraryGrid');

// Navigation elements
const navHome = document.getElementById('navHome');
const navSearch = document.getElementById('navSearch');
const navLibrary = document.getElementById('navLibrary');
const menuToggle = document.getElementById('menuToggle');
const sidebarOverlay = document.getElementById('sidebarOverlay');
const sidebar = document.querySelector('.sidebar');

// Player elements
const currentTrackImage = document.getElementById('currentTrackImage');
const currentTrackName = document.getElementById('currentTrackName');
const currentTrackArtist = document.getElementById('currentTrackArtist');
const playPauseBtn = document.getElementById('playPauseBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const shuffleBtn = document.getElementById('shuffleBtn');
const repeatBtn = document.getElementById('repeatBtn');
const likeBtn = document.getElementById('likeBtn');
const progressSlider = document.getElementById('progressSlider');
const progress = document.getElementById('progress');
const currentTime = document.getElementById('currentTime');
const duration = document.getElementById('duration');
const volumeSlider = document.getElementById('volumeSlider');
const volumeBtn = document.getElementById('volumeBtn');

// Modal elements
const createPlaylistModal = document.getElementById('createPlaylistModal');
const createPlaylistBtn = document.getElementById('createPlaylistBtn');
const closeModal = document.getElementById('closeModal');
const cancelBtn = document.getElementById('cancelBtn');
const confirmCreateBtn = document.getElementById('confirmCreateBtn');
const playlistNameInput = document.getElementById('playlistNameInput');
const playlistDescInput = document.getElementById('playlistDescInput');
const playlistsList = document.getElementById('playlistsList');

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
  setupEventListeners();
  updateGreeting();
  loadPlaylists();
  initializePlayer();
});

function setupEventListeners() {
  // Search functionality
  searchInput.addEventListener('input', handleSearch);

  // Navigation
  navHome.addEventListener('click', goHome);
  navSearch.addEventListener('click', focusSearch);
  navLibrary.addEventListener('click', showLibrary);
  menuToggle.addEventListener('click', toggleSidebar);
  sidebarOverlay.addEventListener('click', closeSidebar);

  // Player controls
  playPauseBtn.addEventListener('click', togglePlayPause);
  prevBtn.addEventListener('click', previousTrack);
  nextBtn.addEventListener('click', nextTrack);
  shuffleBtn.addEventListener('click', toggleShuffle);
  repeatBtn.addEventListener('click', toggleRepeat);
  likeBtn.addEventListener('click', toggleLike);
  volumeBtn.addEventListener('click', toggleMute);

  // Progress and volume
  progressSlider.addEventListener('input', seekTrack);
  volumeSlider.addEventListener('input', changeVolume);

  // Playlist modal
  createPlaylistBtn.addEventListener('click', openPlaylistModal);
  closeModal.addEventListener('click', closePlaylistModal);
  cancelBtn.addEventListener('click', closePlaylistModal);
  confirmCreateBtn.addEventListener('click', createNewPlaylist);

  // Close modal when clicking outside
  createPlaylistModal.addEventListener('click', function(e) {
    if (e.target === createPlaylistModal) {
      closePlaylistModal();
    }
  });

  // Close any open "add to playlist" menu when clicking elsewhere, and support Escape
  document.addEventListener('click', () => closeAllAddMenus());
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      if (createPlaylistModal.classList.contains('active')) closePlaylistModal();
      closeAllAddMenus();
    }
  });

  // Playlist cards
  document.querySelectorAll('.playlist-card').forEach(card => {
    card.addEventListener('click', function() {
      const playlistId = this.dataset.playlist;
      loadPlaylist(playlistId);
    });

    const playBtn = card.querySelector('.play-btn');
    playBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      const playlistId = card.dataset.playlist;
      playPlaylist(playlistId);
    });
  });

  // Featured cards
  document.querySelectorAll('.featured-card').forEach(card => {
    card.addEventListener('click', function() {
      handleFeaturedCard(this.dataset.action);
    });
  });
}

function handleFeaturedCard(action) {
  switch (action) {
    case 'liked':
      displaySearchResults(likedTracks, 'Liked Songs');
      break;
    case 'recent':
      displaySearchResults(recentlyPlayed, 'Recently Played');
      break;
    case 'daily-mix':
      playPlaylist('3');
      break;
    case 'discover':
      playPlaylist('4');
      break;
  }
}

function updateGreeting() {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  document.querySelector('.featured-section h2').textContent = greeting;
}

function handleSearch() {
  const query = searchInput.value.trim().toLowerCase();

  if (query.length === 0) {
    goHome();
    return;
  }

  const results = sampleTracks.filter(track =>
    track.name.toLowerCase().includes(query) ||
    track.artist.toLowerCase().includes(query)
  );

  displaySearchResults(results, 'Search Results');
}

function goHome() {
  searchResults.style.display = 'none';
  librarySection.style.display = 'none';
  featuredSection.style.display = 'block';
  playlistsSection.style.display = 'block';
  setActiveNav(navHome);
  closeSidebar();
}

function focusSearch() {
  setActiveNav(navSearch);
  searchInput.focus();
  closeSidebar();
}

function showLibrary() {
  setActiveNav(navLibrary);
  featuredSection.style.display = 'none';
  playlistsSection.style.display = 'none';
  searchResults.style.display = 'none';
  librarySection.style.display = 'block';
  renderLibrary();
  closeSidebar();
}

function setActiveNav(activeItem) {
  [navHome, navSearch, navLibrary].forEach(item => item.classList.remove('active'));
  activeItem.classList.add('active');
}

function toggleSidebar() {
  sidebar.classList.toggle('open');
  sidebarOverlay.classList.toggle('active');
}

function closeSidebar() {
  sidebar.classList.remove('open');
  sidebarOverlay.classList.remove('active');
}

function renderLibrary() {
  libraryGrid.innerHTML = '';

  const likedCard = document.createElement('div');
  likedCard.className = 'playlist-card library-card';

  const likedIcon = document.createElement('div');
  likedIcon.className = 'library-card-icon liked-icon';
  likedIcon.innerHTML = '<svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';

  const likedTitle = document.createElement('h3');
  likedTitle.textContent = 'Liked Songs';
  const likedCount = document.createElement('p');
  likedCount.textContent = `${likedTracks.length} song${likedTracks.length === 1 ? '' : 's'}`;

  likedCard.append(likedIcon, likedTitle, likedCount);
  likedCard.addEventListener('click', () => displaySearchResults(likedTracks, 'Liked Songs'));
  libraryGrid.appendChild(likedCard);

  userPlaylists.forEach(playlist => {
    const card = document.createElement('div');
    card.className = 'playlist-card library-card';

    const icon = document.createElement('div');
    icon.className = 'library-card-icon playlist-icon';
    icon.innerHTML = '<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>';

    const title = document.createElement('h3');
    title.textContent = playlist.name;
    const count = document.createElement('p');
    count.textContent = `${playlist.tracks.length} song${playlist.tracks.length === 1 ? '' : 's'}`;

    card.append(icon, title, count);
    card.addEventListener('click', () => displaySearchResults(playlist.tracks, playlist.name));
    libraryGrid.appendChild(card);
  });
}

function displaySearchResults(tracks, title) {
  currentPlaylist = [...tracks];
  resultsTitle.textContent = title || 'Search Results';

  searchResults.style.display = 'block';
  featuredSection.style.display = 'none';
  playlistsSection.style.display = 'none';
  librarySection.style.display = 'none';

  tracksList.innerHTML = '';

  if (tracks.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'empty-state';
    empty.textContent = 'No songs here yet.';
    tracksList.appendChild(empty);
    return;
  }

  tracks.forEach(track => {
    const trackElement = createTrackElement(track);
    tracksList.appendChild(trackElement);
  });
}

function createTrackElement(track) {
  const trackDiv = document.createElement('div');
  trackDiv.className = 'track-item';
  trackDiv.innerHTML = `
    <img src="${track.image}" alt="${track.name}">
    <div class="track-info">
      <div class="track-name">${track.name}</div>
      <div class="track-artist">${track.artist}</div>
    </div>
    <div class="track-duration">${track.duration}</div>
  `;

  const addBtn = document.createElement('button');
  addBtn.className = 'track-add-btn';
  addBtn.title = 'Add to playlist';
  addBtn.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>';

  const menu = document.createElement('div');
  menu.className = 'add-to-playlist-menu';
  // Keep clicks inside the menu from bubbling to the track row (which would
  // start playback) or to the document listener (which would close the menu).
  menu.addEventListener('click', (e) => e.stopPropagation());

  addBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleAddMenu(menu, track);
  });

  trackDiv.append(addBtn, menu);

  trackDiv.addEventListener('click', () => {
    playTrack(track);
  });

  return trackDiv;
}

function closeAllAddMenus() {
  document.querySelectorAll('.add-to-playlist-menu.active').forEach(m => {
    m.classList.remove('active');
  });
}

function toggleAddMenu(menu, track) {
  const wasActive = menu.classList.contains('active');
  closeAllAddMenus();
  if (wasActive) return;

  menu.innerHTML = '';

  if (userPlaylists.length === 0) {
    const hint = document.createElement('div');
    hint.className = 'empty-hint';
    hint.textContent = 'Create a playlist first';
    menu.appendChild(hint);
  } else {
    userPlaylists.forEach(playlist => {
      const btn = document.createElement('button');
      btn.textContent = playlist.name;
      btn.addEventListener('click', () => {
        addTrackToPlaylist(playlist, track);
        menu.classList.remove('active');
      });
      menu.appendChild(btn);
    });
  }

  menu.classList.add('active');
}

function addTrackToPlaylist(playlist, track) {
  if (!playlist.tracks.some(t => t.id === track.id)) {
    playlist.tracks.push(track);
    savePlaylists();
  }
}

function loadPlaylist(playlistId) {
  const playlist = samplePlaylists[playlistId];
  if (!playlist) return;

  displaySearchResults(playlist, samplePlaylistNames[playlistId] || 'Playlist');
}

function playPlaylist(playlistId) {
  const playlist = samplePlaylists[playlistId];
  if (!playlist || playlist.length === 0) return;

  currentPlaylist = [...playlist];
  currentTrackIndex = 0;
  playTrack(playlist[0]);
}

function playTrack(track) {
  currentTrack = track;
  updatePlayerUI();

  // Find track index in current playlist
  const index = currentPlaylist.findIndex(t => t.id === track.id);
  if (index !== -1) {
    currentTrackIndex = index;
  }

  addToRecentlyPlayed(track);

  currentTrackSeconds = parseDuration(track.duration);
  currentProgress = 0;
  updateProgressUI();

  isPlaying = true;
  updatePlayPauseButton();

  startProgressLoop();
}

function addToRecentlyPlayed(track) {
  recentlyPlayed = recentlyPlayed.filter(t => t.id !== track.id);
  recentlyPlayed.unshift(track);
  recentlyPlayed = recentlyPlayed.slice(0, 10);
  saveRecentlyPlayed();
}

function parseDuration(durationStr) {
  const [mins, secs] = durationStr.split(':').map(Number);
  return mins * 60 + secs;
}

function updatePlayerUI() {
  if (!currentTrack) return;

  currentTrackImage.src = currentTrack.image;
  currentTrackName.textContent = currentTrack.name;
  currentTrackArtist.textContent = currentTrack.artist;

  // Update like button
  const isLiked = likedTracks.some(track => track.id === currentTrack.id);
  likeBtn.classList.toggle('liked', isLiked);
}

function togglePlayPause() {
  if (!currentTrack) return;

  isPlaying = !isPlaying;
  updatePlayPauseButton();

  if (isPlaying) {
    startProgressLoop();
  } else {
    stopProgressLoop();
  }
}

function updatePlayPauseButton() {
  const svg = playPauseBtn.querySelector('svg');
  if (isPlaying) {
    svg.innerHTML = '<rect x="6" y="4" width="4" height="16" fill="currentColor"/><rect x="14" y="4" width="4" height="16" fill="currentColor"/>';
  } else {
    svg.innerHTML = '<polygon points="5,3 19,12 5,21" fill="currentColor"/>';
  }
}

function previousTrack() {
  if (currentPlaylist.length === 0) return;

  currentTrackIndex = (currentTrackIndex - 1 + currentPlaylist.length) % currentPlaylist.length;
  playTrack(currentPlaylist[currentTrackIndex]);
}

function nextTrack() {
  if (currentPlaylist.length === 0) return;

  if (isShuffled) {
    currentTrackIndex = Math.floor(Math.random() * currentPlaylist.length);
  } else {
    currentTrackIndex = (currentTrackIndex + 1) % currentPlaylist.length;
  }

  playTrack(currentPlaylist[currentTrackIndex]);
}

function toggleShuffle() {
  isShuffled = !isShuffled;
  shuffleBtn.classList.toggle('active', isShuffled);
}

function toggleRepeat() {
  repeatMode = (repeatMode + 1) % 3;

  const svg = repeatBtn.querySelector('svg');
  repeatBtn.classList.remove('active');

  switch (repeatMode) {
    case 0:
      // No repeat - default icon
      svg.innerHTML = '<polyline points="17,1 21,5 17,9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7,23 3,19 7,15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>';
      break;
    case 1:
      // Repeat all
      repeatBtn.classList.add('active');
      svg.innerHTML = '<polyline points="17,1 21,5 17,9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7,23 3,19 7,15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>';
      break;
    case 2:
      // Repeat one
      repeatBtn.classList.add('active');
      svg.innerHTML = '<polyline points="17,1 21,5 17,9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7,23 3,19 7,15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/><text x="12" y="18" text-anchor="middle" font-size="8" fill="currentColor">1</text>';
      break;
  }
}

function toggleLike() {
  if (!currentTrack) return;

  const isLiked = likedTracks.some(track => track.id === currentTrack.id);

  if (isLiked) {
    likedTracks = likedTracks.filter(track => track.id !== currentTrack.id);
  } else {
    likedTracks.push(currentTrack);
  }

  likeBtn.classList.toggle('liked', !isLiked);
  saveLikedTracks();
}

function seekTrack() {
  currentProgress = parseFloat(progressSlider.value);
  updateProgressUI();
}

function changeVolume() {
  const value = volumeSlider.value;
  isMuted = value == 0;
  const volumeBar = document.querySelector('.volume-bar');
  volumeBar.style.setProperty('--volume', value + '%');

  // Update volume icon based on level
  const volumeIcon = volumeBtn.querySelector('svg');
  if (value == 0) {
    volumeIcon.innerHTML = '<polygon points="11,5 6,9 2,9 2,15 6,15 11,19 11,5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>';
  } else if (value < 50) {
    volumeIcon.innerHTML = '<polygon points="11,5 6,9 2,9 2,15 6,15 11,19 11,5"/>';
  } else {
    volumeIcon.innerHTML = '<polygon points="11,5 6,9 2,9 2,15 6,15 11,19 11,5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>';
  }
}

function toggleMute() {
  if (isMuted) {
    volumeSlider.value = volumeBeforeMute;
    isMuted = false;
  } else {
    volumeBeforeMute = parseFloat(volumeSlider.value) || 50;
    volumeSlider.value = 0;
    isMuted = true;
  }
  changeVolume();
}

function startProgressLoop() {
  stopProgressLoop();

  progressIntervalId = setInterval(() => {
    currentProgress += 0.5;

    if (currentProgress >= 100) {
      stopProgressLoop();
      currentProgress = 100;
      updateProgressUI();

      // Handle track end based on repeat mode
      if (repeatMode === 2) {
        // Repeat current track
        currentProgress = 0;
        updateProgressUI();
        startProgressLoop();
      } else if (repeatMode === 1 || currentTrackIndex < currentPlaylist.length - 1) {
        // Move to next track
        nextTrack();
      } else {
        // Stop playing
        isPlaying = false;
        updatePlayPauseButton();
      }
      return;
    }

    updateProgressUI();
  }, 100);
}

function stopProgressLoop() {
  if (progressIntervalId !== null) {
    clearInterval(progressIntervalId);
    progressIntervalId = null;
  }
}

function updateProgressUI() {
  progressSlider.value = currentProgress;
  progress.style.width = currentProgress + '%';

  const currentSeconds = Math.floor((currentProgress / 100) * currentTrackSeconds);
  currentTime.textContent = formatTime(currentSeconds);
  duration.textContent = formatTime(currentTrackSeconds);
}

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function initializePlayer() {
  updateProgressUI();

  // Set initial volume bar width
  const volumeBar = document.querySelector('.volume-bar');
  const initialVolume = volumeSlider.value;
  volumeBar.style.setProperty('--volume', initialVolume + '%');
}

// Playlist management
function openPlaylistModal() {
  createPlaylistModal.classList.add('active');
  playlistNameInput.focus();
}

function closePlaylistModal() {
  createPlaylistModal.classList.remove('active');
  playlistNameInput.value = '';
  playlistDescInput.value = '';
}

function createNewPlaylist() {
  const name = playlistNameInput.value.trim() || 'My Playlist #1';
  const description = playlistDescInput.value.trim();

  const newPlaylist = {
    id: Date.now(),
    name: name,
    description: description,
    tracks: []
  };

  userPlaylists.push(newPlaylist);
  addPlaylistToSidebar(newPlaylist);
  savePlaylists();
  closePlaylistModal();
}

function addPlaylistToSidebar(playlist) {
  const playlistItem = document.createElement('div');
  playlistItem.className = 'playlist-item';

  const span = document.createElement('span');
  span.textContent = playlist.name;
  playlistItem.appendChild(span);

  playlistItem.addEventListener('click', () => {
    displaySearchResults(playlist.tracks, playlist.name);
    closeSidebar();
  });

  playlistsList.appendChild(playlistItem);
}

function loadPlaylists() {
  // Load any existing playlists from localStorage
  const saved = localStorage.getItem('userPlaylists');
  if (saved) {
    try {
      userPlaylists = JSON.parse(saved);
    } catch (e) {
      userPlaylists = [];
    }
    userPlaylists.forEach(playlist => {
      addPlaylistToSidebar(playlist);
    });
  }

  const savedLiked = localStorage.getItem('likedTracks');
  if (savedLiked) {
    try {
      likedTracks = JSON.parse(savedLiked);
    } catch (e) {
      likedTracks = [];
    }
  }

  const savedRecent = localStorage.getItem('recentlyPlayed');
  if (savedRecent) {
    try {
      recentlyPlayed = JSON.parse(savedRecent);
    } catch (e) {
      recentlyPlayed = [];
    }
  }
}

function savePlaylists() {
  localStorage.setItem('userPlaylists', JSON.stringify(userPlaylists));
}

function saveLikedTracks() {
  localStorage.setItem('likedTracks', JSON.stringify(likedTracks));
}

function saveRecentlyPlayed() {
  localStorage.setItem('recentlyPlayed', JSON.stringify(recentlyPlayed));
}
