const buscarbtn = document.getElementById("buscar");
buscarbtn.addEventListener("click", buscarCEP)

function buscarCEP(){
    const cepInformado = document.getElementById("cep");
    const link = 'https://viacep.com.br/ws/${cepInformado}/json/'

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
