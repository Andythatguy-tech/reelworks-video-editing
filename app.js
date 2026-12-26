(function () {
  var c = window.SITE_CONFIG || {};
  document.querySelectorAll("[data-brand]").forEach(function (el) { el.textContent = c.brandName || "ReelWorks"; });
  document.title = (c.brandName || "ReelWorks") + " — Short-Form Video Editing";
  if (c.turnaround) {
    document.getElementById("turnaround").textContent = c.turnaround;
    document.getElementById("faq-turnaround").textContent =
      "48-hour turnaround on every video, counted from when we receive your footage. If we're late, your next video is free.";
  }
  var grid = document.getElementById("package-grid");
  (c.packages || []).forEach(function (p) {
    var card = document.createElement("article");
    card.className = "card package" + (p.popular ? " popular" : "");
    card.innerHTML =
      (p.badge ? '<span class="badge">' + p.badge + "</span>" : "") +
      "<h3></h3><div class='price'>$" + p.price + " <small>/ " + p.unit + "</small></div>" +
      (p.perVideo ? "<div class='per-video'>" + p.perVideo + "</div>" : "") +
      "<p></p><ul>" +
      p.features.map(function (f) { return "<li>" + f + "</li>"; }).join("") +
      "</ul><a class='btn' href='#contact'>Start with this</a>";
    card.querySelector("h3").textContent = p.name;
    card.querySelector("p").textContent = p.blurb;
    grid.appendChild(card);
  });
  var alt = document.getElementById("alt-contact");
  var bits = [];
  if (c.contactEmail && c.contactEmail !== "hello@example.com") bits.push('Prefer email? <a href="mailto:' + c.contactEmail + '">' + c.contactEmail + "</a>");
  if (c.bookingUrl) bits.push('Want to talk first? <a href="' + c.bookingUrl + '">Book a short call</a>');
  alt.innerHTML = bits.join(" · ");
  document.getElementById("year").textContent = new Date().getFullYear();

  document.getElementById("quote-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var f = new FormData(e.target);
    var subject = encodeURIComponent("Video editing quote — " + (f.get("business") || f.get("name")));
    var body = encodeURIComponent(
      "Name: " + f.get("name") + "\nBusiness: " + f.get("business") +
      "\nEmail: " + f.get("email") + "\nPackage: " + f.get("package") +
      "\n\n" + f.get("message"));
    var to = (c.contactEmail && c.contactEmail !== "hello@example.com") ? c.contactEmail : "";
    if (!to) {
      document.getElementById("form-note").textContent =
        "Quote form is being set up — please use the booking link below for now.";
      return;
    }
    window.location.href = "mailto:" + to + "?subject=" + subject + "&body=" + body;
  });
})();
