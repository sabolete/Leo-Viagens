console.log('SITE LEO');
    function abrirCaixa(nome) {
    document.getElementById('tituloDestino').innerText = "Pacote: " + nome;
    document.getElementById('caixa').style.display = "block";
}

    function fecharCaixa() {
        document.getElementById('caixa').style.display = "none";
}