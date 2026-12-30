// Nothing is loaded from YouTube until the reader presses play. Without JavaScript it is a plain link.
document.addEventListener("click", (event) => {
  const link = event.target.closest("a[data-youtube]");
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  const frame = document.createElement("iframe");
  frame.src = `https://www.youtube-nocookie.com/embed/${link.dataset.youtube}?autoplay=1`;
  frame.title = link.querySelector("img").alt.replace("Play video: ", "");
  frame.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
  link.replaceWith(frame);
  frame.focus();
});
