// Builds the support email link on click, so the address never appears in
// the page source as plain text (keeps it away from spam scrapers).
document.querySelectorAll("a[data-mail]").forEach(function (a) {
  var parts = a.getAttribute("data-mail").split("|"); // reversed user | reversed domain
  var rev = function (s) { return s.split("").reverse().join(""); };
  a.addEventListener("click", function (e) {
    e.preventDefault();
    var address = rev(parts[0]) + "@" + rev(parts[1]);
    var subject = a.getAttribute("data-subject") || "Simple Sips";
    window.location.href = "mai" + "lto:" + address + "?subject=" + encodeURIComponent(subject);
  });
  a.setAttribute("href", "#email");
});
