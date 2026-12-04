// Pop-ups (BookingSheet and InfoSheet).
// Every booking button opens the booking form where you are, with no page change.
// A card with data-pop opens its info pop-up first; the pop-up's main button then goes to the real place.
// Without scripts every link still works: it leads to the booking panel, the booking page or the card's page.
(function () {
  var book = document.getElementById('book-dlg');
  if (!book || !book.showModal) return;
  function closeAll() {
    document.querySelectorAll('dialog[open]').forEach(function (d) { d.close(); });
  }
  document.addEventListener('click', function (e) {
    var card = e.target.closest('[data-pop]');
    if (card) {
      var pop = document.getElementById(card.getAttribute('data-pop'));
      if (pop) { e.preventDefault(); closeAll(); pop.showModal(); return; }
    }
    var a = e.target.closest('a[href="book.html"], a[href$="#book"]');
    if (a) { e.preventDefault(); closeAll(); book.showModal(); return; }
    if (e.target.closest('[data-close]')) { closeAll(); return; }
    var inPop = e.target.closest('dialog[open] a[href]');
    if (inPop) { closeAll(); return; }
    if (e.target.tagName === 'DIALOG') e.target.close();
  });
})();
