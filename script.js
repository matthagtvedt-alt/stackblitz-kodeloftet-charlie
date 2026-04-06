function toggleMeny() {
    var lenker = document.getElementById('nav-links');
    lenker.classList.toggle('åpen');
  }
  
  function visVelkommen() {
    document.getElementById('cta-melding').textContent = 'Bla ned for å lære mer om Artemis-programmet!';
    document.getElementById('om-artemis').scrollIntoView({ behavior: 'smooth' });
  }
  
  function visMer() {
    var merFakta = document.getElementById('mer-fakta');
    var knapp = document.querySelector('.mer-knapp');
    if (merFakta.style.display === 'block') {
      merFakta.style.display = 'none';
      knapp.textContent = 'Mer informasjon';
    } else {
      merFakta.style.display = 'block';
      knapp.textContent = 'Skjul informasjon';
    }
  }
  
  var navLenker = document.querySelectorAll('.nav-links a');
  for (var i = 0; i < navLenker.length; i++) {
    navLenker[i].addEventListener('click', function () {
      document.getElementById('nav-links').classList.remove('åpen');
    });
  }
  
  window.addEventListener('scroll', function () {
    var knapp = document.getElementById('scrollTop');
    if (window.scrollY > 300) {
      knapp.style.display = 'block';
    } else {
      knapp.style.display = 'none';
    }
  });
  