document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('[data-switch]').forEach(function(el) {
    el.addEventListener('click', function(e) {
      e.preventDefault();
      const target = el.getAttribute('data-switch');
      document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
      document.getElementById(target).classList.add('active');
    })
  });
});
