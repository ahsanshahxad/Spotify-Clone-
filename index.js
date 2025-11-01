const songsList = document.querySelector(".songsLists");

const songs = [
  {
    id: 1,
    name: "Talha Anjum - 5AM In Lahore  Prod. by Umair (Official Audio)",
    songPath: "/songs/1.mp3",
    coverPath: "/covers/1.jpg",
    duration: "03:45",
  },
  {
    id: 2,
    name: "Talha Anjum - 30 Shooter  Prod. by Umair (Official Audio)",
    songPath: "/songs/2.mp3",
    coverPath: "/covers/1.jpg",
    duration: "04:19",
  },
  {
    id: 3,
    name: "Talha Anjum - Back For More | Prod. by Umair (Official Audio)",
    songPath: "/songs/3.mp3",
    coverPath: "/covers/1.jpg",
    duration: "02:33",
  },
  {
    id: 4,
    name: "Talha Anjum - Crazy, Maybe  Prod. by Umair (Official Audio)",
    songPath: "/songs/4.mp3",
    coverPath: "/covers/1.jpg",
    duration: "04:01",
  },
  {
    id: 5,
    name: "Talha Anjum - Departure Lane  Prod. by Umair (Official Audio)",
    songPath: "/songs/5.mp3",
    coverPath: "/covers/1.jpg",
    duration: "02:47",
  },
  {
    id: 6,
    name: "Talha Anjum - Heartbreak Kid  Prod. by Umair (Official Audio)",
    songPath: "/songs/6.mp3",
    coverPath: "/covers/1.jpg",
    duration: "04:05",
  },
  {
    id: 7,
    name: "Talha Anjum - Let Go  Prod. by Umair (Official Audio)",
    songPath: "/songs/7.mp3",
    coverPath: "/covers/1.jpg",
    duration: "03:09",
  },
  {
    id: 8,
    name: "Talha Anjum - Run It Back  Prod by. Umair (Official Audio)",
    songPath: "/songs/8.mp3",
    coverPath: "/covers/1.jpg",
    duration: "03:33",
  },
  {
    id: 9,
    name: "Talha Anjum - Sweet Talk  Prod. by Umair (Official Audio)",
    songPath: "/songs/9.mp3",
    coverPath: "/covers/1.jpg",
    duration: "03:36",
  },
  {
    id: 10,
    name: "Talha Anjum - Jasmine  Prod. by Umair (Official Audio)",
    songPath: "/songs/10.mp3",
    coverPath: "/covers/1.jpg",
    duration: "02:48",
  },
];

// Dynamically render songs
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

// Select all play buttons
const playButtons = document.querySelectorAll(".songplay");
let currentAudio = null;
let currentButton = null;

playButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const icon = btn.querySelector("i"); // ✅ get existing icon
    const id = parseInt(icon.dataset.id); // ✅ still has data-id
    const song = songs.find((s) => s.id === id);

    // ✅ Toggle play/pause on same button
    if (currentAudio && currentButton === btn) {
      if (currentAudio.paused) {
        currentAudio.play();
        icon.classList.replace("fa-play", "fa-pause"); // ✅ only change class
      } else {
        currentAudio.pause();
        icon.classList.replace("fa-pause", "fa-play");
      }
      return;
    }
    // if (currentAudio && currentButton === btn) {
    //   if (currentAudio.paused) {
    //     currentAudio.play();
    //     btn.innerHTML = (
    //       <div class="pausesong">
    //         <i class="fa-solid fa-pause"></i>
    //       </div>
    //     );
    //   } else {
    //     currentAudio.pause();
    //     btn.innerHTML = <i class="fa-solid fa-play"></i>;
    //   }
    //   return;
    // }

    // Pause old song before starting new one
    if (currentAudio) {
      currentAudio.pause();
      if (currentButton) {
        const oldIcon = currentButton.querySelector("i");
        oldIcon.classList.replace("fa-pause", "fa-play");
      }
    }

    // Create and play new audio
    const audioElement = new Audio(song.songPath);
    currentAudio = audioElement;
    currentButton = btn;

    icon.classList.replace("fa-play", "fa-pause"); // ✅ just change class

    audioElement.play().catch((err) => {
      if (err.name !== "AbortError") console.error(err);
    });

    // ✅ Reset icon when song ends
    audioElement.addEventListener("ended", () => {
      icon.classList.replace("fa-pause", "fa-play");
      currentAudio = null;
      currentButton = null;
    });
  });
});
