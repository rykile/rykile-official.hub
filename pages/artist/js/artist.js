const trackData = {
  "no-lose": {
    title: "No Lose",
    label: "SINGLE / RYK!LE",
    description:
      "「失うものなんてない」という想いを軸にした作品。自分自身の可能性と向き合う楽曲。",
    platforms: [
      {
        name: "Spotify",
        url: "https://open.spotify.com/artist/3QT5Domew29dAmnyotCjl0"
      },
      {
        name: "SoundCloud",
        url: "https://soundcloud.com/rykile"
      }
    ]
  },

  "jung-myself": {
    title: "Jung Myself",
    label: "RELEASE / RYK!LE",
    description:
      "RYK!LEの楽曲作品。作品に込めた背景や解釈を、今後このページで紹介していきます。",
    platforms: [
      {
        name: "Spotify",
        url: "https://open.spotify.com/artist/3QT5Domew29dAmnyotCjl0"
      },
      {
        name: "SoundCloud",
        url: "https://soundcloud.com/rykile"
      }
    ]
  },

  "nandemo": {
    title: "なんとでも",
    label: "RELEASE / RYK!LE",
    description:
      "RYK!LEによるオリジナル作品。楽曲の背景や制作エピソードを今後追加予定。",
    platforms: [
      {
        name: "SoundCloud",
        url: "https://soundcloud.com/rykile"
      }
    ]
  },

  "kouishou": {
    title: "後遺症？",
    label: "RELEASE / RYK!LE",
    description:
      "RYK!LEのオリジナル作品。作品に込めた感情や制作背景を紹介する詳細エリア。",
    platforms: [
      {
        name: "Spotify",
        url: "https://open.spotify.com/artist/3QT5Domew29dAmnyotCjl0"
      },
      {
        name: "SoundCloud",
        url: "https://soundcloud.com/rykile"
      }
    ]
  },

  "child": {
    title: "CH!LD",
    label: "RELEASE / RYK!LE",
    description:
      "RYK!LEによる楽曲作品。配信先や制作情報をここから確認できます。",
    platforms: [
      {
        name: "Spotify",
        url: "https://open.spotify.com/artist/3QT5Domew29dAmnyotCjl0"
      },
      {
        name: "SoundCloud",
        url: "https://soundcloud.com/rykile"
      }
    ]
  }
};

const detailPanel = document.getElementById("track-detail");
const detailTitle = document.getElementById("track-title");
const detailLabel = document.getElementById("track-label");
const detailDescription = document.getElementById("track-description");
const detailPlatforms = document.getElementById("track-platforms");
const closeButton = document.getElementById("track-close");

document.querySelectorAll("[data-track]").forEach((button) => {
  button.addEventListener("click", () => {
    const track = trackData[button.dataset.track];

    if (!track) return;

    detailTitle.textContent = track.title;
    detailLabel.textContent = track.label;
    detailDescription.textContent = track.description;

    detailPlatforms.replaceChildren();

    track.platforms.forEach((platform) => {
      const link = document.createElement("a");

      link.href = platform.url;
      link.textContent = `${platform.name} ↗`;
      link.target = "_blank";
      link.rel = "noopener noreferrer";

      detailPlatforms.appendChild(link);
    });

    detailPanel.hidden = false;
    detailPanel.scrollIntoView({
      behavior: "smooth",
      block: "nearest"
    });
  });
});

closeButton.addEventListener("click", () => {
  detailPanel.hidden = true;
});
