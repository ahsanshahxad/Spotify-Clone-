const songsList = document.querySelector(".songsLists");

const songs = [
  { id: 1, name: "Talha Anjum - 5AM In Lahore  Prod. by Umair (Official Audio)", songPath: "/songs/1.mp3", coverPath: "/covers/1.jpg", duration: "03:45" },
  { id: 2, name: "Talha Anjum - 30 Shooter  Prod. by Umair (Official Audio)", songPath: "/songs/2.mp3", coverPath: "/covers/1.jpg", duration: "04:19" },
  { id: 3, name: "Talha Anjum - Back For More | Prod. by Umair (Official Audio)", songPath: "/songs/3.mp3", coverPath: "/covers/1.jpg", duration: "02:33" },
  { id: 4, name: "Talha Anjum - Crazy, Maybe  Prod. by Umair (Official Audio)", songPath: "/songs/4.mp3", coverPath: "/covers/1.jpg", duration: "04:01" },
  { id: 5, name: "Talha Anjum - Departure Lane  Prod. by Umair (Official Audio)", songPath: "/songs/5.mp3", coverPath: "/covers/1.jpg", duration: "02:47" },
  { id: 6, name: "Talha Anjum - Heartbreak Kid  Prod. by Umair (Official Audio)", songPath: "/songs/6.mp3", coverPath: "/covers/1.jpg", duration: "04:05" },
  { id: 7, name: "Talha Anjum - Let Go  Prod. by Umair (Official Audio)", songPath: "/songs/7.mp3", coverPath: "/covers/1.jpg", duration: "03:09" },
  { id: 8, name: "Talha Anjum - Run It Back  Prod by. Umair (Official Audio)", songPath: "/songs/8.mp3", coverPath: "/covers/1.jpg", duration: "03:33" },
  { id: 9, name: "Talha Anjum - Sweet Talk  Prod. by Umair (Official Audio)", songPath: "/songs/9.mp3", coverPath: "/covers/1.jpg", duration: "03:36" },
  { id: 10, name: "Talha Anjum - Jasmine  Prod. by Umair (Official Audio)", songPath: "/songs/10.mp3", coverPath: "/covers/1.jpg", duration: "02:48" },
];

// render songs
songsList.innerHTML = songs
  .map(
    (song) => `
  <div class="songItem">
      <img src="${song.coverPath}" alt="${song.name}" />
      <span>${song.name}</span>
      <span class="songplaylist">
        <span class="timestamp">${song.duration}</span>
        <div class="songplay">
          <i class="fa-solid fa-play" data-id="${song.id}"></i>
        </div>
      </span>
  </div>
`
  )
  .join("");

// elements
const playButtons = document.querySelectorAll(".songplay");
const masterPlay = document.getElementById("masterPlay");
const progressBar = document.getElementById("myProgressBar");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("previous");
const currentTimeEl = document.getElementById("currentTime");
const totalTimeEl = document.getElementById("totalTime");

let currentAudio = null;
let currentButton = null;

// helper to format seconds -> mm:ss
function formatTime(seconds) {
  if (!seconds || isNaN(seconds) || !isFinite(seconds)) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

// Cleanly stop current audio and reset its button/icon
function stopCurrentAudio() {
  if (currentAudio) {
    try { currentAudio.pause(); } catch (e) {}
    if (currentButton) {
      const oldIcon = currentButton.querySelector("i");
      if (oldIcon) oldIcon.classList.replace("fa-pause", "fa-play");
    }
  }
  // don't clear currentAudio here — startPlaying will replace it
}

// Main function to start playing a song (ensures loadedmetadata handling)
function startPlaying(song, btn) {
  // stop current one
  stopCurrentAudio();

  // create new audio and assign
  currentAudio = new Audio(song.songPath);
  currentButton = btn;

  const icon = btn.querySelector("i");
  icon.classList.replace("fa-play", "fa-pause");
  masterPlay.classList.replace("fa-play", "fa-pause");
  document.getElementById("songName").textContent = song.name;
  document.getElementById("gif").style.opacity = 1;

  // When metadata (duration) is loaded, set total time and optionally set progress to 0
  currentAudio.addEventListener("loadedmetadata", () => {
    totalTimeEl.textContent = formatTime(currentAudio.duration);
    // set progress bar to the correct start (in case currentTime is not zero)
    progressBar.value = currentAudio.duration ? Math.floor((currentAudio.currentTime / currentAudio.duration) * 100) : 0;
  });

  // Update progress and current time while playing
  currentAudio.addEventListener("timeupdate", () => {
    if (!currentAudio || !currentAudio.duration) {
      currentTimeEl.textContent = formatTime(currentAudio ? currentAudio.currentTime : 0);
      return;
    }
    const progress = Math.floor((currentAudio.currentTime / currentAudio.duration) * 100);
    progressBar.value = progress;
    currentTimeEl.textContent = formatTime(currentAudio.currentTime);
    totalTimeEl.textContent = formatTime(currentAudio.duration);
  });

  // When song ends
  currentAudio.addEventListener("ended", () => {
    icon.classList.replace("fa-pause", "fa-play");
    masterPlay.classList.replace("fa-pause", "fa-play");
    document.getElementById("gif").style.opacity = 0;
    progressBar.value = 0;
    currentTimeEl.textContent = "0:00";
    totalTimeEl.textContent = "0:00";
    currentAudio = null;
    currentButton = null;
  });

  // start playback (catch any play errors)
  currentAudio.play().catch((err) => {
    // Autoplay restrictions may prevent play until user interacts; log non-abort errors
    if (err && err.name !== "AbortError") console.error(err);
  });
}

// Attach click handlers for each song play button
playButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const icon = btn.querySelector("i");
    const id = parseInt(icon.dataset.id, 10);
    const song = songs.find((s) => s.id === id);
    if (!song) return;

    // toggle same song
    if (currentAudio && currentButton === btn) {
      if (currentAudio.paused) {
        currentAudio.play();
        icon.classList.replace("fa-play", "fa-pause");
        masterPlay.classList.replace("fa-play", "fa-pause");
      } else {
        currentAudio.pause();
        icon.classList.replace("fa-pause", "fa-play");
        masterPlay.classList.replace("fa-pause", "fa-play");
      }
      return;
    }

    // otherwise start this song
    startPlaying(song, btn);
  });
});

// master play button
masterPlay.addEventListener("click", () => {
  if (!currentAudio || !currentButton) return;
  const icon = currentButton.querySelector("i");
  if (currentAudio.paused) {
    currentAudio.play();
    masterPlay.classList.replace("fa-play", "fa-pause");
    if (icon) icon.classList.replace("fa-play", "fa-pause");
    document.getElementById("gif").style.opacity = 1;
  } else {
    currentAudio.pause();
    masterPlay.classList.replace("fa-pause", "fa-play");
    if (icon) icon.classList.replace("fa-pause", "fa-play");
    document.getElementById("gif").style.opacity = 0;
  }
});

// seek with progress bar (math method)
progressBar.addEventListener("input", () => {
  if (currentAudio && currentAudio.duration) {
    const seekTime = (progressBar.value / 100) * currentAudio.duration;
    currentAudio.currentTime = seekTime;
  }
});

// playSongById uses startPlaying helper
function playSongById(id) {
  const song = songs.find((s) => s.id === id);
  if (!song) return;
  const btn = document.querySelector(`.songplay i[data-id="${id}"]`);
  if (!btn) return;
  // parentElement is the .songplay div — we want that element (not the <i>)
  startPlaying(song, btn.parentElement);
}

// next / prev buttons
nextBtn.addEventListener("click", () => {
  if (!currentAudio && !currentButton) return;
  const currentId = parseInt(currentButton.querySelector("i").dataset.id, 10);
  let nextId = currentId + 1;
  if (nextId > songs.length) nextId = 1;
  playSongById(nextId);
});

prevBtn.addEventListener("click", () => {
  if (!currentAudio && !currentButton) return;
  const currentId = parseInt(currentButton.querySelector("i").dataset.id, 10);
  let prevId = currentId - 1;
  if (prevId < 1) prevId = songs.length;
  playSongById(prevId);
});
