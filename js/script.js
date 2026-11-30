// LOAD 2 SEGUNDOS PARA PÁGINA PRE-LOAD

window.addEventListener('load', () => {

 setTimeout(() => {

 document.getElementById('preload').classList.add('hidden');

 document.getElementById('app').classList.remove('hidden');

 }, 3000);

});

