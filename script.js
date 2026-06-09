// Buscar elementos de input do DOM

// Formulário de sorteio
const formularioDiv = document.querySelector('aside');
const quantidadeNumeros = document.getElementById('quantity');
const intervaloMin = document.getElementById('min');
const intervaloMax = document.getElementById('max');
const naoRepetirNumeros = document.getElementById('check');
const sortearBtn = document.getElementById('submit-btn');

// Div de resultados
const resultadoDiv = document.getElementsByClassName('result-div')[0];
const resultadoOrdinal = document.querySelector('.result-header p:nth-child(2)');
const resultadoNumeros = document.getElementsByClassName('result-numbers')[0];
const sortearNovamenteBtn = document.getElementById('new-btn');

let rodadas = 1;
// Ao clicar no botão, executar a função de sorteio
sortearBtn.addEventListener('click', function (event) {
  event.preventDefault();

  if (!quantidadeNumeros.value || !intervaloMin.value || !intervaloMax.value) {
    alert('Por favor, preencha todos os campos para realizar o sorteio');
    return;
  }

  const numerosSorteados = sortearNumeros(intervaloMin.value, intervaloMax.value, quantidadeNumeros.value, naoRepetirNumeros.checked);

  if (!numerosSorteados) {
    return;
  }

  formularioDiv.classList.add('is-hidden');
  resultadoDiv.classList.remove('is-hidden');

  resultadoOrdinal.innerHTML = `${rodadas}º Resultado`;
  resultadoNumeros.innerHTML = '';
  for (let i = 0; i < numerosSorteados.length; i++) {
    const numero = document.createElement('h1');
    numero.innerHTML = numerosSorteados[i];
    resultadoNumeros.appendChild(numero);
  }
  rodadas++;
});

sortearNovamenteBtn.addEventListener('click', function () {
  formularioDiv.classList.remove('is-hidden');
  resultadoDiv.classList.add('is-hidden');

  quantidadeNumeros.value = '';
  intervaloMin.value = '';
  intervaloMax.value = '';
  naoRepetirNumeros.checked = false;
});

// Função de sorteio
function sortearNumeros(min, max, quantidade, naoRepetir) {
  min = parseInt(min);
  max = parseInt(max);
  quantidade = parseInt(quantidade);

  if (min >= max) {
    alert('O intervalo deve ser maior que o valor inicial');
    return;
  }

  if (quantidade <= 0) {
    alert('A quantidade de números deve ser maior que zero');
    return;
  }

  if (quantidade > 10) {
    alert('A quantidade de números deve ser menor ou igual a 10');
    return;
  }

  if ((quantidade >= max) && naoRepetir) {
    alert('A quantidade de números deve ser menor que o número máximo a ser sorteado para que não haja repetição');
    return;
  }

  const numerosSorteados = [];

  while (numerosSorteados.length < quantidade) {
    // Gerar números aleatórios dentro do intervalo definido 
    const numSorteado = Math.floor(Math.random() * (Math.floor(max) - Math.ceil(min) + 1) + Math.ceil(min));
    if (naoRepetir) {
      if (numerosSorteados.includes(numSorteado)) {
        continue;
      }
    }
    numerosSorteados.push(numSorteado);
  }

  return (numerosSorteados);
}
