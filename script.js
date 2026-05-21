var tela = document.getElementById("display"); //tela
var btns = document.getElementsByTagName("button"); //pega os botões da tela
var aux = ""; //variavel auxiliar

// função para acender botão
function acender(botao) {
  botao.style.backgroundImage = "linear-gradient(gray, red)";
}

// função para apagar botão
function apagar(botao) {
  botao.style.backgroundImage = "linear-gradient(gray, black)";
}

// função de apagar tela
function clearAll() {
  aux = "";
  tela.innerHTML = "";
}

// função de apagar último caractere
function backspace() {
  aux = aux.slice(0, -1);
  tela.innerHTML = aux;
}

// função dos botões
function pressed(v) {
  aux += v;
  tela.innerHTML = aux;
}

// calcular
function calculate() {
  try {
    aux = eval(aux).toString();
    tela.innerHTML = aux;
  } catch {
    tela.innerHTML = "Erro";
    aux = "";
  }
}

// clique nos botões da página
for (let i = 0; i < btns.length; i++) {
  btns[i].addEventListener("mousedown", function () {
    acender(btns[i]);
  });

  btns[i].addEventListener("mouseup", function () {
    apagar(btns[i]);
  });
}

// teclado - apertar
document.addEventListener("keydown", function (event) {
  for (let i = 0; i < btns.length; i++) {
    // acende botão correspondente
    if (btns[i].innerHTML == event.key) {
      acender(btns[i]);
    }

    // enter = botão =
    if (event.key == "Enter" && btns[i].innerHTML == "=") {
      acender(btns[i]);
      calculate();
    }

    // backspace = botão <
    if (event.key == "Backspace" && btns[i].innerHTML == "<") {
      acender(btns[i]);
      backspace();
    }

    // escape = botão C
    if (event.key == "Escape" && btns[i].innerHTML == "C") {
      acender(btns[i]);
      clearAll();
    }
  }

  // números e operadores
  if ("0123456789+-*/.".includes(event.key)) {
    pressed(event.key);
  }
});

// teclado - soltar
document.addEventListener("keyup", function (event) {
  for (let i = 0; i < btns.length; i++) {
    if (btns[i].innerHTML == event.key) {
      apagar(btns[i]);
    }

    if (event.key == "Enter" && btns[i].innerHTML == "=") {
      apagar(btns[i]);
    }

    if (event.key == "Backspace" && btns[i].innerHTML == "<") {
      apagar(btns[i]);
    }

    if (event.key == "Escape" && btns[i].innerHTML == "C") {
      apagar(btns[i]);
    }
  }
});
