// Stand-in for a heavy third-party script loaded synchronously in the head.
(function () {
  var start = Date.now();
  while (Date.now() - start < 400) { /* simulated long task */ }
  window.widgetsReady = true;
})();
