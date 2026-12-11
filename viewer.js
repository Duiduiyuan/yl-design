const viewer = document.querySelector('.viewer');
const viewerImage = document.querySelector('.viewer-image');
const viewerTitle = document.querySelector('.viewer-title');
const viewerScroll = document.querySelector('.viewer-scroll');

document.querySelectorAll('.page').forEach((page) => {
  page.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    const image = page.querySelector('img');
    viewerImage.src = page.href;
    viewerImage.alt = image.alt;
    viewerTitle.textContent = image.alt;
    viewerImage.classList.toggle('portrait', page.classList.contains('portrait'));
    viewer.showModal();
    viewerScroll.scrollTo(0, 0);
  });
});

document.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
