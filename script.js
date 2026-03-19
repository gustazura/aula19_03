//tipos primitivos
// bollean
var boolean = false;
console.log(`A variável ${boolean} tem o tipo ${typeof(boolean)}`);

var number = 1;
console.log(`A variável ${number} tem o tipo ${typeof(number)}`);

// usando variavel global
var nome = 'Gustavo';

//usando variavel local 

function nomeDaFuncao() {
    var sobrenome = 'Ferreira'
    console.log(sobrenome);
}

console.log(nome);
nomeDaFuncao();

// comparação
var comparacao = 'O' == 0;
console.log(comparacao);

var comparacaoIdentica = '0' === 0;
console.log(comparacaoIdentica);

// operadores assimétrico
var mult = 5 * 56;
console.log(mult);

var divisao = 45 / 2;
console.log(divisao);

// operadores ralacionais
// >, <, ==, !=, <=, >=
var maiorOuIgual = 5 >= 6;
console.log(maiorOuIgual);

var diferente = 4 != 8;
console.log(diferente);

// operadores lógicos
// &&(e), ||(ou), ! (not)
var e = true && true;
console.log(e);

var ou = true || false;
console.log(ou);

var not = !true;
console.log(not);