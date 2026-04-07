function toggleMeny() {
    var lenker = document.querySelector('#nav-links');
    lenker.classList.toggle('åpen');
  }
  
  function visVelkommen() {
    document.querySelector('#cta-melding').textContent = 'Bla ned for å lære mer om Artemis-programmet!';
    document.querySelector('#om-artemis').scrollIntoView({ behavior: 'smooth' });
  }
  
  function visMer() {
    var merFakta = document.querySelector('#mer-fakta');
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
      document.querySelector('#nav-links').classList.remove('åpen');
    });
  }
  
  window.addEventListener('scroll', function () {
    var knapp = document.querySelector('#scrollTop');
    if (window.scrollY > 300) {
      knapp.style.display = 'block';
    } else {
      knapp.style.display = 'none';
    }
  });
  