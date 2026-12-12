
/* ===================================
   SONG DATA
=================================== */

const song = {

  title: "Bara",

  status: "released",

  lyrics: [
    "[Verse 1]",
    "ここに歌詞の1行目",
    "ここに歌詞の2行目",
    "ここに歌詞の3行目",
    "ここに歌詞の4行目",
    "",
    "[Chorus]",
    "ここに歌詞の5行目",
    "ここに歌詞の6行目",
    "ここに歌詞の7行目",
    "ここに歌詞の8行目"
  ]

};


/* ===================================
   ELEMENTS
=================================== */

const lyricsContent =
  document.getElementById("lyrics-content");

const progress =
  document.getElementById("lyrics-progress");

const prevButton =
  document.getElementById("prev-lines");

const nextButton =
  document.getElementById("next-lines");

const lineCount =
  document.getElementById("line-count");

const navigation =
  document.getElementById("lyrics-navigation");

const viewButtons =
  document.querySelectorAll(".view-btn");


/* ===================================
   STATE
=================================== */

let viewMode = "partial";
let currentPage = 0;


/* ===================================
   LYRICS PROCESSING
=================================== */

// Empty lines are retained as stanza separators.
const lyrics = song.lyrics;

function getPages() {

  const linesPerPage = Number(lineCount.value);

  const pages = [];

  for (
    let i = 0;
    i < lyrics.length;
    i += linesPerPage
  ) {

    pages.push(
      lyrics.slice(i, i + linesPerPage)
    );

  }

  return pages;

}


/* ===================================
   DISPLAY
=================================== */

function renderLyrics() {

  lyricsContent.classList.add("fade");

  setTimeout(() => {

    if (viewMode === "full") {

      lyricsContent.textContent =
        lyrics.join("\n");

      navigation.hidden = true;

    } else {

      const pages = getPages();

      currentPage = Math.min(
        currentPage,
        pages.length - 1
      );

      lyricsContent.textContent =
        pages[currentPage].join("\n");

      navigation.hidden = false;

      progress.textContent =
        `${currentPage + 1} / ${pages.length}`;

      prevButton.disabled =
        currentPage === 0;

      nextButton.disabled =
        currentPage >= pages.length - 1;

    }

    lyricsContent.classList.remove("fade");

  }, 120);

}


/* ===================================
   VIEW MODE
=================================== */

viewButtons.forEach(button => {

  button.addEventListener("click", () => {

    viewMode = button.dataset.view;

    currentPage = 0;

    viewButtons.forEach(btn => {

      const active =
        btn === button;

      btn.classList.toggle(
        "active",
        active
      );

      btn.setAttribute(
        "aria-pressed",
        active
      );

    });

    renderLyrics();

  });

});


/* ===================================
   PAGE NAVIGATION
=================================== */

prevButton.addEventListener("click", () => {

  if (currentPage > 0) {

    currentPage--;

    renderLyrics();

  }

});


nextButton.addEventListener("click", () => {

  const pages = getPages();

  if (currentPage < pages.length - 1) {

    currentPage++;

    renderLyrics();

  }

});


/* ===================================
   LINE COUNT
=================================== */

lineCount.addEventListener("change", () => {

  currentPage = 0;

  renderLyrics();

});


/* ===================================
   INITIALIZE
=================================== */

document.getElementById("song-title")
  .textContent = song.title;

document.getElementById("song-status")
  .textContent = song.status;

renderLyrics();
