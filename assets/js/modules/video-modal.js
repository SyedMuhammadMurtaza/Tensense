/* =========================================================
   Video modal
   Any button with data-video opens it. data-video can be:
   - an .mp4/.webm file, e.g. "assets/videos/process.mp4"
   - a YouTube or Vimeo link
   Empty data-video shows a "coming soon" message.
   Also reveals the .process section when it scrolls into view.
   ========================================================= */
function embedUrl(url) {
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
  if (yt) return `https://www.youtube.com/embed/${yt[1]}?autoplay=1&rel=0`;
  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1`;
  return null;
}

export function initVideoModal() {
  const modal = document.getElementById("videoModal");
  const frame = document.getElementById("videoFrame");
  const buttons = document.querySelectorAll("[data-video]");
  if (!modal || !frame) return;

  let lastButton = null;

  const open = (url) => {
    frame.replaceChildren();
    const embed = url && embedUrl(url);

    if (embed) {
      const iframe = document.createElement("iframe");
      iframe.src = embed;
      iframe.allow = "autoplay; fullscreen; picture-in-picture";
      iframe.allowFullscreen = true;
      iframe.title = "Video";
      frame.appendChild(iframe);
    } else if (url) {
      const video = document.createElement("video");
      video.src = url;
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      frame.appendChild(video);
    } else {
      const empty = document.createElement("div");
      empty.className = "video-empty";
      empty.textContent = "Video coming soon.";
      frame.appendChild(empty);
    }

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modal.querySelector(".video-close").focus();
  };

  const close = () => {
    modal.hidden = true;
    frame.replaceChildren(); // stops playback
    document.body.style.overflow = "";
    lastButton && lastButton.focus();
  };

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      lastButton = btn;
      open(btn.dataset.video.trim());
    });
  });

  modal.querySelector(".video-close").addEventListener("click", close);
  modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) close(); });

  /* Entrance animation for the process section */
  const section = document.querySelector(".process");
  if (section) {
    if (!("IntersectionObserver" in window)) {
      section.classList.add("is-visible");
    } else {
      const io = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add("is-visible");
          io.disconnect();
        }
      }, { threshold: 0.3 });
      io.observe(section);
    }
  }
}
