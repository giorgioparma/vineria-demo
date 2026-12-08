(function () {
  'use strict';

  var el = document.getElementById('map');
  if (!el || typeof L === 'undefined') return;

  var lat = parseFloat(el.dataset.lat);
  var lng = parseFloat(el.dataset.lng);
  var zoom = parseInt(el.dataset.zoom || '16', 10);
  var name = el.dataset.name || '';
  var address = el.dataset.address || '';

  if (isNaN(lat) || isNaN(lng)) return;

  var accent =
    getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() ||
    '#c9a15a';

  var map = L.map(el, {
    scrollWheelZoom: false,
    attributionControl: true
  }).setView([lat, lng], zoom);

  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);

  var marker = L.circleMarker([lat, lng], {
    radius: 8,
    color: accent,
    weight: 2,
    fillColor: accent,
    fillOpacity: 1
  }).addTo(map);

  var popup = '<strong>' + name + '</strong>';
  if (address) popup += '<br>' + address;
  marker.bindPopup(popup);
  marker.openPopup();
})();
