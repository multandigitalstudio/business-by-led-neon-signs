// Shared navigation, footer year, interactive sign preview and quote form.
document.addEventListener("DOMContentLoaded", () => {
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.textContent = isOpen ? "×" : "☰";
    });
  }

  const textInput = document.querySelector("#sign-text");
  const previewText = document.querySelector("#preview-text");
  const fontSelect = document.querySelector("#sign-font");
  const preview = document.querySelector("#sign-preview");
  const designLink = document.querySelector("#send-design");
  let selectedColour = "#ffffff";

  function updatePreview() {
    if (!textInput || !previewText) return;
    previewText.textContent = textInput.value.trim() || "YOUR TEXT";
    if (fontSelect) previewText.style.fontFamily = fontSelect.value;
    previewText.style.color = selectedColour;
    previewText.style.textShadow = `0 0 5px ${selectedColour}, 0 0 15px ${selectedColour}, 0 0 35px ${selectedColour}`;
    if (designLink) {
      const params = new URLSearchParams({
        design: textInput.value,
        colour: selectedColour,
        size: document.querySelector("#sign-size")?.value || "",
        notes: document.querySelector("#sign-notes")?.value || ""
      });
      designLink.href = `contact.html?${params.toString()}`;
    }
  }
  if (textInput) {
    textInput.addEventListener("input", updatePreview);
    fontSelect?.addEventListener("change", updatePreview);
    document.querySelector("#sign-size")?.addEventListener("change", updatePreview);
    document.querySelector("#sign-notes")?.addEventListener("input", updatePreview);
    document.querySelectorAll(".swatch").forEach((swatch) => {
      swatch.addEventListener("click", () => {
        document.querySelectorAll(".swatch").forEach((item) => item.classList.remove("selected"));
        swatch.classList.add("selected");
        selectedColour = swatch.dataset.colour || "#ffffff";
        updatePreview();
      });
    });
    updatePreview();
  }

  // Carry the design preview details into the quote form.
  const query = new URLSearchParams(window.location.search);
  const message = document.querySelector("#message");
  if (message && query.has("design")) {
    message.value = `Design text: ${query.get("design")}\nLED colour: ${query.get("colour")}\nApproximate size: ${query.get("size")}\nExtra details: ${query.get("notes")}`;
  }

  const quoteForm = document.querySelector("#quote-form");
  if (quoteForm) {
    quoteForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(quoteForm);
      const subject = encodeURIComponent("Business by LED – Neon LED Signs quote request");
      const body = encodeURIComponent(
        `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nPhone: ${data.get("phone")}\nProject type: ${data.get("type")}\n\nProject details:\n${data.get("message")}`
      );
      const status = document.querySelector("#form-status");
      if (status) status.textContent = "Opening your email app with the quote request. Add the business email address before launch.";
      // Replace the placeholder recipient with the client's confirmed business email before publishing.
      window.location.href = `mailto:CLIENT-EMAIL@example.com?subject=${subject}&body=${body}`;
    });
  }
});
