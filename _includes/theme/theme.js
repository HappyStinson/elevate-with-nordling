// The theme toggle in the header. It cycles through three choices:
// the device's own setting (auto), then the opposite theme, then the device's theme pinned.
// So the first two clicks always change what you see. A pinned choice is kept in localStorage.
const root = document.documentElement;
const button = document.querySelector(".theme-toggle");
const label = button?.querySelector(".theme-toggle-label");
const deviceDark = matchMedia("(prefers-color-scheme: dark)");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

const deviceTheme = () => (deviceDark.matches ? "dark" : "light");
const choice = () => root.dataset.theme || "auto";
const shownTheme = (c = choice()) => (c === "auto" ? deviceTheme() : c);

function nextChoice() {
	const device = deviceTheme();
	const opposite = device === "dark" ? "light" : "dark";
	const current = choice();
	if (current === "auto") return opposite;
	if (current === opposite) return device;
	return "auto";
}

function describe(c) {
	return c === "auto" ? `same as your device (${deviceTheme()})` : c;
}

function render() {
	if (!button) return;
	const text = `Theme: ${describe(choice())}. Switch to ${describe(nextChoice())}.`;
	label.textContent = text;
	button.title = text;
}

function apply(c) {
	if (c === "auto") {
		delete root.dataset.theme;
	} else {
		root.dataset.theme = c;
	}
	try {
		if (c === "auto") localStorage.removeItem("theme");
		else localStorage.setItem("theme", c);
	} catch {}
	render();
}

// Day breaks (or night falls) in a circle that grows out of the toggle.
function switchTo(c, x, y) {
	const changesLook = shownTheme(c) !== shownTheme();
	if (!changesLook || !document.startViewTransition || reduceMotion.matches) {
		apply(c);
		return;
	}
	root.classList.add("theme-switching");
	const transition = document.startViewTransition(() => apply(c));
	transition.ready.then(() => {
		const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
		root.animate(
			{ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
			{ duration: 650, easing: "cubic-bezier(.4, 0, .2, 1)", pseudoElement: "::view-transition-new(root)" },
		);
	});
	transition.finished.finally(() => root.classList.remove("theme-switching"));
}

if (button) {
	button.hidden = false;
	button.addEventListener("click", () => {
		const box = button.getBoundingClientRect();
		switchTo(nextChoice(), box.left + box.width / 2, box.top + box.height / 2);
	});
	deviceDark.addEventListener("change", render);
	// Keep other open tabs in step
	addEventListener("storage", (event) => {
		if (event.key !== "theme") return;
		if (event.newValue === "light" || event.newValue === "dark") root.dataset.theme = event.newValue;
		else delete root.dataset.theme;
		render();
	});
	render();
}
