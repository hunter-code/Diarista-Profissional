// LOAD 2 SEGUNDOS PARA PÁGINA PRE-LOAD ==================================================================================

window.addEventListener('load', () => {

 setTimeout(() => {

 document.getElementById('preload').classList.add('hidden');

 document.getElementById('app').classList.remove('hidden');

 }, 3000);

});

//Para trocar minha tela =================================================================================================

function irPara(idTela){
    //Para esconder todas as telas  escohidas(clicadas)
    document.querySelectorAll('.screen').forEach(
        tela =>{
            tela.classList.remove('active');
        }
     );
     //Mostra a tela escolhidas(clicadas)
     document.getElementById(idTela).classList.add('active');
     // Faz a tela voltar para o topo
     window.scrollTo({
        top:0,
         behavior:"smooth"
     });

}
// Para quando clicar em selecionar serviços===============================================================================
function selecionarServico(servico){
document.getElementById('servico-escolhido').innerText = "✅ Voceê escolheu :  " + servico;
setTimeout(()=> irPara('tela-precos'),800);

}