document.getElementById('search').onclick = function() {
  var capital = document.getElementById('capital').value;
  fetch('https://restcountries.com/v3.1/capital/' + capital)
    .then(r => r.json())
    .then(data => {
      var tbody = document.getElementById('result');
      tbody.innerHTML = '';
      data.forEach(country => {
        var tr = document.createElement('tr');
        tr.innerHTML =
          '<td>' + country.name.common + '</td>' +
          '<td>' + country.capital[0] + '</td>' +
          '<td>' + country.population + '</td>' +
          '<td>' + country.region + '</td>' +
          '<td>' + country.subregion + '</td>';
        tbody.appendChild(tr);
      });
    });
};