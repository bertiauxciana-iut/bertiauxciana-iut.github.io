document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.posts > article').forEach(function (article) {
    var text = article.querySelector('.project-description');
    var button = article.querySelector('.read-more');
    if (!text || !button) return;
    // Hide the control when the description already fits in the preview.
    if (text.scrollHeight <= text.clientHeight + 2) { button.hidden = true; return; }
    button.addEventListener('click', function () {
      var expanded = text.classList.toggle('is-expanded');
      button.setAttribute('aria-expanded', String(expanded));
      button.textContent = expanded ? 'Réduire' : 'Lire la suite';
    });
  });
});
