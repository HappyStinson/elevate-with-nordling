// Opens a photo from a .gallery large in a <dialog>, with previous/next (buttons, arrow keys
// or a swipe) and Escape to close.
// Images wrapped in a link (e.g. to Instagram) keep their link.
(() => {
	const galleries = document.querySelectorAll(".gallery");
	if (!galleries.length || !window.HTMLDialogElement) return;

	const dialog = document.createElement("dialog");
	dialog.className = "gallery-dialog";
	dialog.setAttribute("aria-label", "Photo");
	dialog.innerHTML = `<figure><img alt=""><figcaption></figcaption></figure>
		<button type="button" class="gallery-close" aria-label="Close">&times;</button>
		<button type="button" class="gallery-prev" aria-label="Previous photo">&lsaquo;</button>
		<button type="button" class="gallery-next" aria-label="Next photo">&rsaquo;</button>`;
	document.body.append(dialog);
	const big = dialog.querySelector("img");
	const caption = dialog.querySelector("figcaption");

	let photos = [];
	let index = 0;
	const show = (i) => {
		index = (i + photos.length) % photos.length;
		const photo = photos[index];
		big.src = photo.currentSrc || photo.src;
		big.alt = photo.alt;
		caption.textContent = photo.alt;
		const many = photos.length > 1;
		dialog.querySelector(".gallery-prev").hidden = !many;
		dialog.querySelector(".gallery-next").hidden = !many;
	};

	for (const gallery of galleries) {
		const imgs = [...gallery.querySelectorAll("img")].filter((img) => !img.closest("a"));
		for (const img of imgs) {
			img.tabIndex = 0;
			img.setAttribute("role", "button");
			const open = () => {
				photos = imgs;
				show(imgs.indexOf(img));
				dialog.showModal();
			};
			img.addEventListener("click", open);
			img.addEventListener("keydown", (e) => {
				if (e.key === "Enter" || e.key === " ") {
					e.preventDefault();
					open();
				}
			});
		}
	}

	// Swipe left or right on touch screens to flip photos. A swipe is a mostly
	// horizontal move of at least 40px; the click that follows it is ignored.
	let startX = 0, startY = 0, swiped = false;
	dialog.addEventListener("touchstart", (e) => {
		if (e.touches.length !== 1) return;
		startX = e.touches[0].clientX;
		startY = e.touches[0].clientY;
		swiped = false;
	}, { passive: true });
	dialog.addEventListener("touchend", (e) => {
		if (photos.length < 2 || e.changedTouches.length !== 1) return;
		const dx = e.changedTouches[0].clientX - startX;
		const dy = e.changedTouches[0].clientY - startY;
		if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
		swiped = true;
		show(dx < 0 ? index + 1 : index - 1);
	});
	dialog.addEventListener("click", (e) => {
		if (swiped) {
			e.stopImmediatePropagation();
			swiped = false;
		}
	}, { capture: true });

	dialog.querySelector(".gallery-close").addEventListener("click", () => dialog.close());
	dialog.querySelector(".gallery-prev").addEventListener("click", () => show(index - 1));
	dialog.querySelector(".gallery-next").addEventListener("click", () => show(index + 1));
	big.addEventListener("click", () => dialog.close());
	dialog.addEventListener("click", (e) => {
		if (e.target === dialog || e.target.tagName === "FIGURE") dialog.close();
	});
	dialog.addEventListener("keydown", (e) => {
		if (e.key === "ArrowLeft") show(index - 1);
		if (e.key === "ArrowRight") show(index + 1);
	});
})();
