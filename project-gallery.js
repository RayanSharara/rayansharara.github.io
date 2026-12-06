const projectGallery = document.querySelector("#project-gallery");
const galleryViewer = document.querySelector("#gallery-viewer");
const viewerImage = document.querySelector("#gallery-image");
const viewerCaption = document.querySelector("#gallery-caption");
const viewerTitle = document.querySelector("#gallery-title");
let viewerImages = [];
let viewerIndex = 0;

function showViewerImage(index) {
  viewerIndex = (index + viewerImages.length) % viewerImages.length;
  const image = viewerImages[viewerIndex];
  viewerImage.alt = image.caption;
  viewerImage.classList.remove("gallery-arrival");
  viewerImage.src = image.src;
  viewerCaption.textContent = (viewerIndex + 1) + " / " + viewerImages.length + " · " + image.caption;
}
viewerImage.addEventListener("load", () => viewerImage.classList.add("gallery-arrival"));

document.querySelector("#gallery-close").addEventListener("click", () => galleryViewer.close());
document.querySelector("#gallery-prev").addEventListener("click", () => showViewerImage(viewerIndex - 1));
document.querySelector("#gallery-next").addEventListener("click", () => showViewerImage(viewerIndex + 1));
galleryViewer.addEventListener("keydown", event => {
  const direction = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
  if (!direction) return;
  event.preventDefault();
  showViewerImage(viewerIndex + direction);
});

function showProjectGallery(project) {
  projectGallery.replaceChildren();
  projectGallery.hidden = !project.images;
  for (const [index, image] of (project.images ?? []).entries()) {
    const tile = document.createElement("button");
    tile.type = "button";
    tile.className = "gallery-tile";
    tile.setAttribute("aria-label", "Expand " + image.caption);
    tile.setAttribute("aria-haspopup", "dialog");
    const thumbnail = document.createElement("img");
    thumbnail.src = image.src;
    thumbnail.alt = "";
    const caption = document.createElement("span");
    caption.textContent = image.caption + " ↗";
    tile.append(thumbnail, caption);
    tile.addEventListener("click", () => {
      viewerImages = project.images;
      viewerTitle.textContent = project.title;
      showViewerImage(index);
      galleryViewer.showModal();
    });
    projectGallery.append(tile);
  }
}
