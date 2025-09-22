// Array com informações dos queijos
var tabQueijos = new Array(3);
tabQueijos[0] = ["Canastra", "Harmoniza perfeitamente com tintos de corpo médio e taninos macios.", "QueijoCanastra_150.jpg"];
tabQueijos[1] = ["Minas", "Combina bem com vinhos brancos leves e frutados.", "QueijoMinas_150.jpg"];
tabQueijos[2] = ["Gorgonzola", "Pede vinhos intensamente aromáticos e com tendência adocicada, como os do Porto, os Madeira ou Moscatéis.", "QueijoGorgonzola_150.jpg"];


// Array com preços dos queijos

var tabPrecos = [
  ["Canastra", "500g", "QueijoCanastra_150.jpg", "70,00"],
  ["Minas", "400g", "QueijoMinas_150.jpg", "23,00"],
  ["Coalho", "500g", "QueijoCoalho_150.jpg", "40,00"],
  ["Gorgonzola", "200g", "QueijoGorgonzola_150.jpg", "20,00"],
  ["Brie", "200g", "QueijoBrie_150.jpg", "30,00"]
];

// Função com preços dos queijos

function mostraQueijoDesc(tipo) {
  document.getElementById("NomeDes").innerHTML = tabPrecos[tipo][0];
  document.getElementById("ImgDes").innerHTML = "<img src='" + tabPrecos[tipo][2] + "' width='150'>";
  document.getElementById("PesPrcDes").innerHTML = "<p>Peso: " + tabPrecos[tipo][1] +
    "<br><br>Preço: R$  <span class='preco'>" + tabPrecos[tipo][3] + "</span></p>";
}

// Função para abrir a janela de harmonização
function MostraQueijo(tipo) {
  var jan = open("", tabQueijos[tipo][0],
    "location=no,status=no,width=300,height=380");

  with (jan.document) {
    write("<!DOCTYPE html>");
    write("<html><head><title>");
    write("Harmonização de Queijos</title>");
    write("<link rel='stylesheet' href='canastraoqueijos.css'>");
    write("</head><body>");
    write("<div class='janQueijos'>");
    write("<h3>", tabQueijos[tipo][0], "</h3>");
    write("<img src=' ", tabQueijos[tipo][2], " 'width='150'><br>");
    write("<p class='janDesc'>", tabQueijos[tipo][1], "</p>");
    write("<form><input type='button' value='Fechar' onClick='window.close();'/></form>");
    write("</div>");
    write("</body></html>");
    close();
  }
}

// Função para verificar o CPF

function calculaDV(num) 
{
  var resto = 0, soma = 0;
  for (let i = 2; i < 11; i++) 
    {
      soma = soma + (num % 10) * i;
      num = parseInt(num / 10);
  }
  resto = (soma % 11);
  return (resto > 1) ? (11 - resto) : 0;
}

function verificaCPF(valor) {
  // a) Verifica se tem 11 caracteres
  if (valor.length !== 11) {
      alert("CPF tem de ter 11 dígitos!");
      return;
  }

  // b) Verifica se todos são dígitos
  if (!/^\d{11}$/.test(valor)) {
      alert("Insira apenas os dígitos, caractere inválido!");
      return;
  }

  // c) Verifica os dígitos verificadores
  const identCPF = parseInt(valor.substring(0, 9));
  const dv1 = parseInt(valor.charAt(9));
  const dv2 = parseInt(valor.charAt(10));

  const esperado1 = calculaDV(identCPF);
  const esperado2 = calculaDV(identCPF * 10 + esperado1);

  if (dv1 !== esperado1 || dv2 !== esperado2) {
      alert("Dígitos verificadores inválidos!");
      return;
  }

  // CPF válido – nada é exibido, usuário pode continuar
}

// FUnção para incluir itens a lista

var tabValores = [
  [" ", 0],
  ["Canastra (500g)", 70],
  ["Queijo Minas (400g)", 23],
  ["Queijo  Coalho (500g)", 40],
  ["Gorgonzola (200g)", 20],
  ["Queijo Brie (200g)", 30]
];

function IncluiLista( sel ) {
  var prod = sel.selectedIndex;
  if ( prod != 0 ) {
    var tip = tabValores[prod][0];
    var prc = tabValores[prod][1];

    sel.selectedIndex = 0;
    with ( sel.form ) {
      listaPedidos.value += tip + '\n';
      TxtTotal.value = prc + parseInt(TxtTotal.value);
    }
  }
  else
    alert("Nenhum Produto selecionado!");
}
