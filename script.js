$(function () {

  /* ----- Light / dark mode (remembered in the browser) ----- */
  var $html = $("html"), $toggle = $("#themeToggle");
  function setTheme(theme) {
    $html.attr("data-bs-theme", theme);
    $toggle.text(theme === "dark" ? "🌙" : "☀️");
    try { localStorage.setItem("theme", theme); } catch (e) {}
  }
  var saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  setTheme(saved === "light" ? "light" : "dark");
  $toggle.on("click", function () {
    setTheme($html.attr("data-bs-theme") === "dark" ? "light" : "dark");
  });

  /* ----- Skill bars ----- */
  $(".skill-bar").each(function () {
    var level = $(this).data("level");
    var $fill = $(this).find(".fill");
    setTimeout(function () { $fill.css("width", level + "%"); }, 300);
  });

  /* ----- Project filter ----- */
  $(".btn-filter").on("click", function () {
    var filter = $(this).data("filter");
    $(".btn-filter").removeClass("active");
    $(this).addClass("active");
    var shown = 0;
    $(".project").each(function () {
      var match = filter === "all" || $(this).data("category").split(" ").indexOf(filter) !== -1;
      $(this).toggle(match);
      if (match) shown++;
    });
    $("#noProjects").toggleClass("d-none", shown > 0);
  });

  /* ----- Project details modal ----- */
  var modal = new bootstrap.Modal($("#projectModal")[0]);
  $(".project-card").on("click", function () {
    $("#modalTitle").text($(this).data("title"));
    $("#modalDesc").text($(this).data("desc"));
    $("#modalTech").text($(this).data("tech"));
    modal.show();
  });

  /* ----- Contact form: live validation ----- */
  var rules = {
    name:    function (v) { return v.trim().length >= 3; },
    email:   function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); },
    subject: function (v) { return v.trim().length >= 3; },
    message: function (v) { return v.trim().length >= 10; }
  };
  function check($field) {
    var ok = rules[$field.attr("id")]($field.val());
    $field.toggleClass("is-valid", ok).toggleClass("is-invalid", !ok);
    return ok;
  }
  $("#contactForm .form-control").on("input blur", function () { check($(this)); });
  $("#message").on("input", function () { $("#count").text($(this).val().length); });

  $("#contactForm").on("submit", function (e) {
    var allValid = true;
    $(this).find(".form-control").each(function () {
      if (!check($(this))) allValid = false;
    });
    if (!allValid) {
      e.preventDefault();
      $(this).find(".is-invalid").first().trigger("focus");
    }
  });
});
