/* Visionneuse : un clic sur une image de la galerie l'affiche en entier */
(function () {
	var links = document.querySelectorAll('a.galerie-img');
	if (!links.length) return;

	var overlay = document.createElement('div');
	overlay.className = 'lightbox';
	overlay.innerHTML = '<button type="button" class="lightbox-close" aria-label="Fermer">&times;</button><img alt="" />';
	document.body.appendChild(overlay);
	var big = overlay.querySelector('img');

	function close() { overlay.classList.remove('open'); big.removeAttribute('src'); }

	links.forEach(function (a) {
		a.addEventListener('click', function (e) {
			e.preventDefault();
			var img = a.querySelector('img');
			big.src = a.getAttribute('href');
			big.alt = img ? img.alt : '';
			overlay.classList.add('open');
		});
	});
	overlay.addEventListener('click', close);
	document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
})();
