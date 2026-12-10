/* Subtle scroll reveals: section headings, cards, tributes, timeline items.
   Elements animate once. The hidden state only applies when <html> has class "js". */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (!items.length) return;

  function showAll() { items.forEach(function (el) { el.classList.add('is-visible'); }); }

  if (reduce || !('IntersectionObserver' in window)) { showAll(); return; }

  // Stagger siblings inside a group by 80 ms (capped).
  var groups = document.querySelectorAll('.cards, .tributes, .timeline, .section-links');
  Array.prototype.forEach.call(groups, function (g) {
    var kids = Array.prototype.filter.call(g.children, function (c) { return c.classList.contains('reveal'); });
    kids.forEach(function (el, i) {
      el.style.setProperty('--reveal-delay', Math.min(i, 6) * 80 + 'ms');
    });
  });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target); // animate only once
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });

  items.forEach(function (el) { io.observe(el); });
})();
