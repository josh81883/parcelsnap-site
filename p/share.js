// ParcelSnap shared-property page (2.7). Reads ?lat=&lng=&a= and validates them with the same rules as the apps
// (PropertyLink.swift / PropertyLink.kt). Text goes in with textContent only (never innerHTML); the only links built
// are the parcelsnap:// app link and an Apple Maps or Google Maps link for the same point. Nothing is sent anywhere.
(function () {
  var q = new URLSearchParams(location.search);
  var latText = q.get("lat") || "", lngText = q.get("lng") || "";
  var num = /^-?\d{1,3}(\.\d{1,7})?$/;
  var lat = Number(latText), lng = Number(lngText);
  var ok = num.test(latText) && num.test(lngText) && lat >= 13 && lat <= 72 && lng >= -180 && lng <= -64;
  if (!ok) { document.getElementById("bad").classList.remove("hidden"); return; }
  var label = (q.get("a") || "").replace(/[^A-Za-z0-9 ,.#'\/&-]/g, "").replace(/\s+/g, " ").trim().slice(0, 120);
  var point = lat.toFixed(5) + "," + lng.toFixed(5);
  if (label) {
    document.getElementById("title").textContent = label;
    document.title = label + " · ParcelSnap";
  }
  document.getElementById("where").textContent = "Shared from ParcelSnap · map point " + point;
  var app = "parcelsnap://property?lat=" + lat.toFixed(5) + "&lng=" + lng.toFixed(5) + (label ? "&a=" + encodeURIComponent(label) : "");
  var open = document.getElementById("open");
  open.href = app; open.classList.remove("hidden");
  var apple = /iPhone|iPad|Macintosh/.test(navigator.userAgent);
  var map = document.getElementById("map");
  map.href = apple ? "https://maps.apple.com/?ll=" + point + "&q=" + encodeURIComponent(label || "Shared property")
                   : "https://www.google.com/maps/search/?api=1&query=" + point;
  map.classList.remove("hidden");
})();
