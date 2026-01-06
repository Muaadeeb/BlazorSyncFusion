window.loadIndicator = function () {
    // Hide all loading indicators
    document.querySelectorAll('.loading-indicator').forEach(function (element) {
        element.style.display = 'none';
    });
};