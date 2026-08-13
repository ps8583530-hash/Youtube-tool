const youtubeInput = document.getElementById("youtubeUrl");
const previewBtn = document.getElementById("previewBtn");

const result = document.getElementById("result");
const thumbnail = document.getElementById("thumbnail");
const videoIdText = document.getElementById("videoIdText");
const errorMessage = document.getElementById("errorMessage");

const watchBtn = document.getElementById("watchBtn");
const shareBtn = document.getElementById("shareBtn");
const copyBtn = document.getElementById("copyBtn");

function getYouTubeVideoId(url) {
  try {
    const parsedUrl = new URL(url);

    if (
      parsedUrl.hostname.includes("youtube.com") &&
      parsedUrl.pathname === "/watch"
    ) {
      return parsedUrl.searchParams.get("v");
    }

    if (parsedUrl.hostname === "youtu.be") {
      return parsedUrl.pathname.substring(1).split("/")[0];
    }

    if (
      parsedUrl.hostname.includes("youtube.com") &&
      parsedUrl.pathname.startsWith("/shorts/")
    ) {
      return parsedUrl.pathname.split("/")[2];
    }

    if (
      parsedUrl.hostname.includes("youtube.com") &&
      parsedUrl.pathname.startsWith("/embed/")
    ) {
      return parsedUrl.pathname.split("/")[2];
    }

    return null;

  } catch (error) {
    return null;
  }
}

function showError(message) {
  errorMessage.textContent = message;
  result.classList.add("hidden");
}

function showVideo(videoId) {

  const videoUrl =
    `https://www.youtube.com/watch?v=${videoId}`;

  thumbnail.src =
    `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;

  videoIdText.textContent =
    `Video ID: ${videoId}`;

  watchBtn.href = videoUrl;

  result.classList.remove("hidden");
  errorMessage.textContent = "";
}

previewBtn.addEventListener("click", function () {

  const url = youtubeInput.value.trim();

  if (!url) {
    showError("Please paste a YouTube video link.");
    return;
  }

  const videoId = getYouTubeVideoId(url);

  if (!videoId) {
    showError("Invalid YouTube link.");
    return;
  }

  showVideo(videoId);
});

youtubeInput.addEventListener("keydown", function (event) {

  if (event.key === "Enter") {
    previewBtn.click();
  }

});

copyBtn.addEventListener("click", async function () {

  const videoId = getYouTubeVideoId(
    youtubeInput.value.trim()
  );

  if (!videoId) return;

  const videoUrl =
    `https://www.youtube.com/watch?v=${videoId}`;

  await navigator.clipboard.writeText(videoUrl);

  copyBtn.textContent = "✓ Copied!";

  setTimeout(() => {
    copyBtn.textContent = "📋 Copy Link";
  }, 1500);

});

shareBtn.addEventListener("click", async function () {

  const videoId = getYouTubeVideoId(
    youtubeInput.value.trim()
  );

  if (!videoId) return;

  const videoUrl =
    `https://www.youtube.com/watch?v=${videoId}`;

  if (navigator.share) {

    await navigator.share({
      title: "YouTube Video",
      url: videoUrl
    });

  } else {

    await navigator.clipboard.writeText(videoUrl);

    shareBtn.textContent = "✓ Link Copied!";

    setTimeout(() => {
      shareBtn.textContent = "↗ Share";
    }, 1500);

  }

});
