var loadingBox = document.getElementById("loading-box");
var errorBox = document.getElementById("error-box");
var targetLabel = document.getElementById("target-label");
var retryBtn = document.getElementById("retry-btn");

function showError() {
  loadingBox.style.display = "none";
  errorBox.style.display = "block";
  retryBtn.focus();
}

function launchPortal() {
  errorBox.style.display = "none";
  loadingBox.style.display = "block";
  targetLabel.textContent = CONFIG.TARGET_URL;

  var done = false;
  var timer = setTimeout(function () {
    if (!done) {
      done = true;
      showError();
    }
  }, CONFIG.TIMEOUT_MS);

  fetch(CONFIG.TARGET_URL, { mode: "no-cors", cache: "no-store" })
    .then(function () {
      if (!done) {
        done = true;
        clearTimeout(timer);
        window.location.replace(CONFIG.TARGET_URL);
      }
    })
    .catch(function () {
      if (!done) {
        done = true;
        clearTimeout(timer);
        showError();
      }
    });
}

document.addEventListener("keydown", function (e) {
  if (e.keyCode === 10009 || e.keyCode === 27) {
    if (window.history.length > 1) {
      window.history.back();
    }
  }
});

window.onload = launchPortal;
