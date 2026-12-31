// adsb.fi asks to be named, with a link, wherever its data is shown.
(function () {
  var credit = document.querySelector('.credit');
  if (!credit) return;
  var link = document.createElement('a');
  link.href = 'https://adsb.fi';
  link.target = '_blank';
  link.rel = 'noopener';
  link.textContent = 'adsb.fi';
  credit.insertBefore(document.createTextNode('Live planes: '), credit.firstChild);
  credit.insertBefore(link, credit.childNodes[1]);
  credit.insertBefore(document.createTextNode('. Backup '), credit.childNodes[2]);
  credit.childNodes[3].nodeValue = credit.childNodes[3].nodeValue.replace('Flight data', 'flight data');
}());
