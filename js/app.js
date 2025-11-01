const buscarbtn = document.getElementById("buscar");
buscarbtn.addEventListener("click", buscarCEP)

function buscarCEP(){
    const cepInformado = document.getElementById("cep");
    const link = 'https://viacep.com.br/ws/${cepInformado.value}/json/'


    // Sanitiza o CEP - remove caracteres não numéricos
    cepInformado.value = cepInformado.value.replace(/\D/g, ''); // RegEX (Pesquisar)

    if(cepInformado.value == ""){
        mostrarErro(cepInformado);
        return; //Retorno antecipado
    }

    if(cepInformado.value.length != 8){
        mostrarErro();
        return;
    }

        mostrarErro();
        return;
    }

    //Busca CEP
    fetch(link)
    fetch(`https://viacep.com.br/ws/${cepInformado.value}/json/`)
    .then((response) => response.json())
    .then((dados) => {
        console.log(dados);
        document.getElementById('dados').innerHTML = `
        <p>CEP:${dados.cep}</p>
        <p>Logradouro: ${dados.logradouro}</p>
        <p>Completo: ${dados.complemento}</p>
        <p>Bairro: ${dados.bairro}</p>
        <p>Cidade: ${dados.localidade}</p>
        <p>Estado: ${dados.uf}</p>
    `});
}

function mostrarErro(){
    const dados = document.getElementById('dados');
    dados.innerHTML = `<p>CEP não encontrado. Tente novamente.</p>`;

}