(() => {
  const dialog = document.createElement("dialog");
  dialog.className = "image-lightbox";
  dialog.setAttribute("aria-label", "Image gallery");

  const image = document.createElement("img");
  image.alt = "";

  const controls = document.createElement("div");
  controls.className = "image-lightbox-controls";

  const previous = document.createElement("button");
  previous.type = "button";
  previous.setAttribute("aria-label", "Previous image");
  previous.textContent = "‹";

  const count = document.createElement("span");
  count.className = "image-lightbox-count";
  count.setAttribute("aria-live", "polite");

  const next = document.createElement("button");
  next.type = "button";
  next.setAttribute("aria-label", "Next image");
  next.textContent = "›";

  const close = document.createElement("button");
  close.type = "button";
  close.setAttribute("aria-label", "Close image gallery");
  close.textContent = "×";

  controls.append(previous, count, next, close);
  dialog.append(image, controls);
  document.body.append(dialog);

  let gallery = [];
  let index = 0;

  function showImage() {
    const anchor = gallery[index];
    image.src = anchor.href;
    image.alt = anchor.querySelector("img")?.alt || "";
    count.textContent = `${index + 1} / ${gallery.length}`;
    previous.disabled = gallery.length < 2;
    next.disabled = gallery.length < 2;
  }

  function move(amount) {
    if (gallery.length < 2) return;
    index = (index + amount + gallery.length) % gallery.length;
    showImage();
  }

  document.addEventListener("click", (event) => {
    const anchor = event.target.closest(".gallery a[href]");
    if (!anchor || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    const container = anchor.closest(".gallery");
    gallery = [...container.querySelectorAll("a[href]")];
    index = gallery.indexOf(anchor);
    showImage();
    dialog.showModal();
  });

  previous.addEventListener("click", () => move(-1));
  next.addEventListener("click", () => move(1));
  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") move(-1);
    if (event.key === "ArrowRight") move(1);
  });
})();
