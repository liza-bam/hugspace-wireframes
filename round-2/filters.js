/* FilterBar behaviour for the round 2 wireframes.
   Each .hs-filters bar names its list in data-list and the word for its items in data-noun.
   Each item in the list carries data-<name> for every filter name (data-type="career").
   Ticks in one filter widen the result; different filters narrow it. */
document.querySelectorAll('.hs-filters[data-list]').forEach(function (bar) {
  var list = document.querySelector(bar.dataset.list);
  if (!list) return;
  var items = Array.prototype.slice.call(list.children);
  var noun = bar.dataset.noun || 'results';
  var filters = bar.querySelectorAll('.hs-filter');
  var clear = bar.querySelector('.hs-filters-clear');
  var result = bar.parentNode.querySelector('.hs-filters-result');

  function update() {
    var chosen = {};
    var total = 0;
    filters.forEach(function (f) {
      var ticked = f.querySelectorAll('input:checked');
      var badge = f.querySelector('.hs-filter-count');
      badge.innerHTML = ticked.length ? ticked.length + '<span class="hs-sr"> selected</span>' : '';
      total += ticked.length;
      ticked.forEach(function (i) { (chosen[i.name] = chosen[i.name] || []).push(i.value); });
    });
    var shown = 0;
    items.forEach(function (el) {
      var ok = Object.keys(chosen).every(function (name) { return chosen[name].indexOf(el.dataset[name]) > -1; });
      el.hidden = !ok;
      if (ok) shown++;
    });
    if (clear) clear.hidden = total === 0;
    if (result) result.textContent = shown === items.length ? 'Showing all ' + items.length + ' ' + noun : 'Showing ' + shown + ' of ' + items.length + ' ' + noun;
  }

  bar.addEventListener('change', update);
  if (clear) clear.addEventListener('click', function () {
    bar.querySelectorAll('.hs-filter input:checked').forEach(function (i) { i.checked = false; });
    update();
    var first = bar.querySelector('.hs-filter > summary');
    if (first) first.focus();
  });

  // one panel open at a time; Escape or a click outside closes it
  filters.forEach(function (f) {
    f.addEventListener('toggle', function () {
      if (f.open) filters.forEach(function (o) { if (o !== f) o.open = false; });
    });
  });
  document.addEventListener('click', function (e) {
    filters.forEach(function (f) { if (f.open && !f.contains(e.target)) f.open = false; });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    filters.forEach(function (f) {
      if (f.open) { f.open = false; f.querySelector('summary').focus(); }
    });
  });

  update();
});
