// Função da página inicial
function mostrarBoasVindas() 
{alert("Bem-vindo à Loja do Emerson!");}

// Função da página do produto
function confirmarCompra()
 {alert("Você selecionou o Notebook Gamer X15!");}

// Função do formulário de contato
function enviarContato(event) 
{event.preventDefault(); // Impede o recarregamento da página

    let nome = document.getElementById("nome").value.trim();
    let email = document.getElementById("email").value.trim();
    let mensagem = document.getElementById("mensagem").value.trim();
    let resultado = document.getElementById("resultadoContato");

    if (nome === "" || email === "" || mensagem === "") 
    {resultado.innerText = "Preencha todos os campos antes de enviar.";} 

else {resultado.innerText = "Obrigado, " + nome + "! Sua mensagem foi registrada nesta demonstração.";}
}