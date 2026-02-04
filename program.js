var map = L.map('map').setView([4.673825857666873, -74.05130357301314], 13);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);
var marker = L.marker([4.673825857666873, -74.05130357301314]).addTo(map);
marker.bindPopup("<b>Esri Colombia!</b>").openPopup();