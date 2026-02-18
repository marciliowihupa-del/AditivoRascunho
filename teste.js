function salvarEIrParaPagina2() {
    // 1. Pegar o texto do textarea
    var textoObjeto = document.getElementById("meuTextArea").value;
    // 1. Pegar o texto do input empresa
    var textoEmpresa = document.getElementById("empresaInput").value;

    // 1. Pegar o CNPJ do input empresa
    var CNPJEmpresa = document.getElementById("empresaCNPJInput").value;
    // 1. Pegar o Rua do input empresa
    var ruaEmpresa = document.getElementById("empresaRua").value;
    // pegar o numero
    var numeroEmpresa = document.getElementById("numeroEmpresa").value;
    //Pegar o complemento da rua
    var qualquerCoisa = document.getElementById("CompRuaEmpresa").value;
    //pegar bairro
    var bairroEmpr = document.getElementById("empBairro").value;

    var cidadeEmpresa = document.getElementById("CidadeEmpres").value;
    var ufEmpr = document.getElementById("ufEmpresa").value;
    var cepEmpr = document.getElementById("cep").value;
    var nomeRepEmpr = document.getElementById("nomeRespEmpresa").value;
    var EnderRespEmpr = document.getElementById("endResEmp").value;
    //NOVOS
    var numEndResp = document.getElementById("numEndResp").value;
    var comEndResp = document.getElementById("compEndResp").value;
    var bairrEndResp = document.getElementById("bairrEndResp").value;
    var cidadEndResp = document.getElementById("cidEndResp").value;
    var ufEndResp = document.getElementById("ufEndResp").value;
    var cpfResp = document.getElementById("cpfResp").value;
    var rgResp = document.getElementById("rgResp").value;
    var numPl = document.getElementById("plNum").value;

    var modalidade = document.getElementById("modalidade").value;
    var numModalidade = document.getElementById("numModalidade").value;
    var ContratoNumero = document.getElementById("contNumero").value;
    var ContratoPRazo = document.getElementById("prazoContrato").value;
    var DataInicio = document.getElementById("dataInicio").value;
    var Dotacao = document.getElementById("dotacao").value;
    var DataAtual = document.getElementById("dataAtual").value;

    // 2. Salvar no localStorage texto objeto
    localStorage.setItem("textoSalvo", textoObjeto);

    // 2. Salvar no localStorage texto empresa
    localStorage.setItem("TextoEmpresa", textoEmpresa);

    // 2. Salvar no localStorage CNPJ empresa
    localStorage.setItem("CNPJEmpresa", CNPJEmpresa);
    // Salvar no localStorage Rua empresa
    localStorage.setItem("ruaEmpresa", ruaEmpresa);
    //salvar numero
    localStorage.setItem("numRua", numeroEmpresa);
    //salvar complemento
    localStorage.setItem("Coisa", qualquerCoisa);
    //Salvar bairro no localStorare
    localStorage.setItem("bairro", bairroEmpr);
    localStorage.setItem("cidade", cidadeEmpresa);
    localStorage.setItem("ufEmpresa", ufEmpr);
    localStorage.setItem("cep", cepEmpr);
    localStorage.setItem("respEmpresa", nomeRepEmpr);
    localStorage.setItem("endResEmpr", EnderRespEmpr);
    //NOVO
    localStorage.setItem("numEndResp", numEndResp);
    localStorage.setItem("compEndResp", comEndResp);
    localStorage.setItem("bairEndResp", bairrEndResp);
    localStorage.setItem("cidEndResp", cidadEndResp);
    localStorage.setItem("ufEndResp", ufEndResp);
    localStorage.setItem("cpfResp", cpfResp);
    localStorage.setItem("rgResp", rgResp);
    localStorage.setItem("numPL", numPl);

    localStorage.setItem("modalidade", modalidade);
    localStorage.setItem("numModalidade", numModalidade);
    localStorage.setItem("contNumero", ContratoNumero);
    localStorage.setItem("prazoContrato", ContratoPRazo);
    localStorage.setItem("dataInicio", DataInicio);
    localStorage.setItem("dotacao", Dotacao);
    localStorage.setItem("dataAtual", DataAtual)

    // 3. Ir para a próxima página
    window.location.href = "indextTest.html";
}


//PAGINA 2

// 1. Buscar o texto do objeto salvo no localStorage
var textoRecebido = localStorage.getItem("textoSalvo");

// 1. Buscar o texto da empresa salvo no localStorage
var textoRecebidoEmpresa = localStorage.getItem("TextoEmpresa");

// 1. Buscar o CNPJ da empresa salvo no localStorage
var CNPJEmpresa = localStorage.getItem("CNPJEmpresa");
// Buscar rua salva no localStorage
var ruaEmpresa = localStorage.getItem("ruaEmpresa");
//pegar numero da rua
var numeroEmpresa = localStorage.getItem("numRua");
//pegar complemento salvo no localstorage
var c_Rua = localStorage.getItem("Coisa");
//Pegar bairro no localStorage
var pegarBairro = localStorage.getItem("bairro");
var Cidade = localStorage.getItem("cidade");
var ufempresa = localStorage.getItem("ufEmpresa");
var cepEmpre = localStorage.getItem("cep");
var nomeRepEmpr = localStorage.getItem("respEmpresa");
var EnderRespEmpr = localStorage.getItem("endResEmpr");

//NOVO
var pegNumEndResp = localStorage.getItem("numEndResp");
var compEndResp = localStorage.getItem("compEndResp");
var bairEndResp = localStorage.getItem("bairEndResp");
var cidadeEndResp = localStorage.getItem("cidEndResp");
var ufEndResp = localStorage.getItem("ufEndResp");
var cpfResp = localStorage.getItem("cpfResp");
var rgfResp = localStorage.getItem("rgResp");
var numPL = localStorage.getItem("numPL");

var modalidade = localStorage.getItem("modalidade");
var numModalidade = localStorage.getItem("numModalidade");
var contNumero = localStorage.getItem("contNumero");
var prazoContrato = localStorage.getItem("prazoContrato");
var DataInic = localStorage.getItem("dataInicio");
var Dotacao = localStorage.getItem("dotacao");
var data_atual = localStorage.getItem("dataAtual");


// 2. Exibir na página
document.getElementById("resultado").innerText = textoRecebido;

//Exibir na página 
if (textoRecebidoEmpresa) {
    document.getElementById("resultadoEmpresa1").innerText = textoRecebidoEmpresa;
    document.getElementById("resultadoEmpresa2").innerText = textoRecebidoEmpresa;
    document.getElementById("resultadoEmpresa3").innerText = textoRecebidoEmpresa;
}

if (CNPJEmpresa) {
    document.getElementById("CNPJ1").innerText = CNPJEmpresa;
    document.getElementById("CNPJ2").innerText = CNPJEmpresa;

}
//exibir na página
document.getElementById("ruaEmpresa").innerText = ruaEmpresa;
document.getElementById("numRua").innerText = numeroEmpresa;
document.getElementById("Complemento").innerText = c_Rua;
document.getElementById("bairrinho").innerText = pegarBairro;
document.getElementById("cidade").innerText = Cidade;
document.getElementById("uf").innerText = ufempresa;
document.getElementById("cep").innerText = cepEmpre;
document.getElementById("resp").innerText = nomeRepEmpr;
document.getElementById("endresp").innerText = EnderRespEmpr;
//NOVO

document.getElementById("numero").innerText = pegNumEndResp;
document.getElementById("complemento").innerText = compEndResp;
document.getElementById("bairro").innerText = bairEndResp;
document.getElementById("cidadeRes").innerText = cidadeEndResp;
document.getElementById("ufRes").innerText = ufEndResp;
document.getElementById("cpf").innerText = cpfResp;
document.getElementById("rg").innerText = rgfResp;
document.getElementById("PLnum").innerText = numPL;

document.getElementById("modalidade").innerText = modalidade;
document.getElementById("num").innerText = numModalidade;
document.getElementById("contrNumero").innerText = contNumero;
document.getElementById("prazo").innerText = prazoContrato;
document.getElementById("inicio").innerText = DataInic;
document.getElementById("dotacao").innerText = Dotacao;
document.getElementById("dataAtual").innerText = data_atual;