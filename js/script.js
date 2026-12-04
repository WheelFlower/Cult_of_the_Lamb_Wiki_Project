/* Shared JavaScript for the Cult Guide website. */

// Load Bootstrap so the responsive navigation works.
(() => {
	const script = document.createElement("script");
	script.src = "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js";
	script.defer = true;
	document.head.appendChild(script);
})();

// Initialize page controls after the HTML has been loaded.
document.addEventListener("DOMContentLoaded", () => {
	// Toggle doctrine categories.
	document.querySelectorAll("[id^='toggle']").forEach(button => {
		const sectionId = {
			toggleSustenance: "sustenance",
			toggleAfterlife: "afterlife",
			toggleWorkWorship: "work-worship",
			toggleLawOrder: "law-order",
			togglePossessions: "possessions"
		}[button.id];
		const section = sectionId && document.getElementById(sectionId);
		if (!section) return;
		button.addEventListener("click", () => {
			section.classList.toggle("hidden");
			button.textContent = section.classList.contains("hidden") ? "Show" : "Hide";
		});
	});

	// Toggle every content block between a Crusades heading and the next heading.
	document.querySelectorAll("[data-section-toggle]").forEach(button => {
		button.addEventListener("click", () => {
			const heading = button.closest(".section-heading");
			if (!heading) return;

			const hide = button.getAttribute("aria-expanded") !== "false";
			let content = heading.nextElementSibling;
			while (content && !content.matches(".section-heading")) {
				content.classList.toggle("d-none", hide);
				content = content.nextElementSibling;
			}

			button.setAttribute("aria-expanded", String(!hide));
			button.textContent = hide ? "Show section" : "Hide section";
		});
	});
});

const formStatus = document.querySelector("#formStatus");
document.querySelector("#feedbackForm").addEventListener("submit", (event) => {
	event.preventDefault();
	const email = document.querySelector("#email").value.trim();
	const fbDetail = document.querySelector("#fbDetail").value.trim();
	 if(!email || !fbDetail) {
        formStatus.textContent = "Please enter your email and detail of feedback.";
		return;
    } else {
		formStatus.textContent = "Thank you for your feedback!";
		document.querySelector("#feedbackForm").reset();
	}
});