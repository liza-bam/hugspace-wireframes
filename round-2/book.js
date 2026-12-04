// BookingSheet: every booking button opens the booking form where you are, with no page change.
// Without scripts the links still work: they lead to the booking panel or the booking page.
(function () {
  var d = document.getElementById('book-dlg');
  if (!d || !d.showModal) return;
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href="book.html"], a[href$="#book"]');
    if (a) { e.preventDefault(); d.showModal(); return; }
    if (e.target === d) d.close();
  });
})();
