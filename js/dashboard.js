(function () {
    "use strict";

    var loginForm = document.getElementById("loginForm");
    var loginView = document.getElementById("loginView");
    var appView = document.getElementById("appView");
    var loginMessage = document.getElementById("loginMessage");
    var loginTab = document.getElementById("loginTab");
    var logoutButton = document.getElementById("logoutButton");
    var syncState = document.getElementById("syncState");
    var deviceState = document.getElementById("deviceState");
    var activityList = document.getElementById("activityList");
    var timeLimit = document.getElementById("timeLimit");
    var limitValue = document.getElementById("limitValue");

    function showDashboard() {
        loginView.classList.add("is-hidden");
        appView.classList.remove("is-hidden");
    }

    function showLogin() {
        appView.classList.add("is-hidden");
        loginView.classList.remove("is-hidden");
    }

    function addActivity(message, icon) {
        var item = document.createElement("li");
        item.innerHTML = '<span class="lnr ' + icon + '"></span>' + message;
        activityList.insertBefore(item, activityList.firstChild);
    }

    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();
        loginMessage.textContent = "LGDUSA admin signed in locally. Connect Firebase/Auth API for production login.";
        window.setTimeout(showDashboard, 350);
    });

    logoutButton.addEventListener("click", function () {
        loginForm.reset();
        loginMessage.textContent = "";
        showLogin();
    });

    loginTab.addEventListener("click", function (event) {
        event.preventDefault();
        showLogin();
    });

    timeLimit.addEventListener("input", function () {
        limitValue.textContent = timeLimit.value + "h";
        syncState.textContent = "Office mobile limit set to " + timeLimit.value + "h";
    });

    Array.prototype.forEach.call(document.querySelectorAll("[data-action]"), function (button) {
        button.addEventListener("click", function () {
            var action = button.getAttribute("data-action");
            syncState.textContent = action + " sent";

            if (action === "Lock phone") {
                deviceState.textContent = "Locked";
                addActivity("Remote lock requested for office mobile", "lnr-lock");
                return;
            }

            if (action === "Request location") {
                addActivity("Location refresh requested for office mobile", "lnr-location");
                return;
            }

            addActivity(action + " rule updated", "lnr-checkmark-circle");
        });
    });
}());
