var loadingBox = document.getElementById("loading-box");
var errorBox = document.getElementById("error-box");
var targetLabel = document.getElementById("target-label");
var retryBtn = document.getElementById("retry-btn");

function showError(msg) {
  loadingBox.style.display = "none";
  errorBox.style.display = "block";
  if (msg) {
    var p = errorBox.querySelector("p");
    if (p) p.textContent = msg;
  }
  retryBtn.focus();
}

function openInWebView() {
  window.location.replace(CONFIG.TARGET_URL);
}

function launchPortal() {
  errorBox.style.display = "none";
  loadingBox.style.display = "block";
  targetLabel.textContent = CONFIG.TARGET_URL;

  try {
    if (typeof tizen !== "undefined" && tizen.application) {
      var appControl = new tizen.ApplicationControl(
        "http://tizen.org/appcontrol/operation/view",
        CONFIG.TARGET_URL
      );
      tizen.application.launchAppControl(
        appControl,
        "org.tizen.browser",
        function () {
          targetLabel.textContent = "Tarayicida acildi.";
        },
        function () {
          openInWebView();
        }
      );
      return;
    }
  } catch (e) {
    // WebView fallback
  }

  openInWebView();
}

document.addEventListener("keydown", function (e) {
  if (e.keyCode === 10009 || e.keyCode === 27) {
    if (window.history.length > 1) {
      window.history.back();
    }
  }
});

window.onload = launchPortal;
