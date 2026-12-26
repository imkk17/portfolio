// Empêche le clic droit et le glisser-déposer sur les images et les vidéos.
['contextmenu', 'dragstart'].forEach(type => {
  document.addEventListener(type, e => {
    if (e.target.closest && e.target.closest('img, video')) e.preventDefault();
  });
});
