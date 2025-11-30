document.getElementById('equationForm').addEventListener('submit', function (event) {
  event.preventDefault();

  const equation = document.getElementById('equation').value;
  const method = document.getElementById('method').value;
  const x0 = parseFloat(document.getElementById('x0').value);
  const x1 = parseFloat(document.getElementById('x1').value);

  let result = '';

  // Selección del método
  if (method === 'bisection') {
    result = solveBisection(x0, x1);
  } else if (method === 'newton') {
    result = solveNewton(x0);
  } else if (method === 'secant') {
    result = solveSecant(x0, x1);
  }

  // Mostrar el resultado
  document.getElementById('solution').textContent = `Solution: ${result}`;
});

// Método de Bisección (implementado)
function solveBisection(x0, x1) {
  let a = x0;
  let b = x1;
  let tolerance = 0.0001;
  let maxIter = 100;
  let iter = 0;
  let c;

  while (iter < maxIter) {
    c = (a + b) / 2;
    if (Math.abs(f(c)) < tolerance) {
      return c; // Retorna la raíz encontrada
    }
    if (f(a) * f(c) < 0) {
      b = c;
    } else {
      a = c;
    }
    iter++;
  }
  return c;  // Retornar la aproximación final
}

// Función para evaluar la ecuación
function f(x) {
  return Math.pow(x, 3) - 0.8 * x - 20;  // Esta es la ecuación x^3 - 0.8*x - 20
}

// Método de Newton-Raphson (implementado)
function solveNewton(x0) {
  let tolerance = 0.0001;
  let maxIter = 100;
  let iter = 0;
  let x = x0;

  while (iter < maxIter) {
    let fx = f(x);
    let fx_prime = 3 * Math.pow(x, 2) - 0.8; // Derivada de la función f(x)
    let xNew = x - fx / fx_prime;
    if (Math.abs(xNew - x) < tolerance) {
      return xNew;
    }
    x = xNew;
    iter++;
  }
  return x;  // Retornar la aproximación final
}

// Método de Secante (implementado)
function solveSecant(x0, x1) {
  let tolerance = 0.0001;
  let maxIter = 100;
  let iter = 0;
  let xPrev = x0;
  let xCurr = x1;

  while (iter < maxIter) {
    let fxPrev = f(xPrev);
    let fxCurr = f(xCurr);
    let xNew = xCurr - fxCurr * (xCurr - xPrev) / (fxCurr - fxPrev);
    if (Math.abs(xNew - xCurr) < tolerance) {
      return xNew;
    }
    xPrev = xCurr;
    xCurr = xNew;
    iter++;
  }
  return xCurr;  // Retornar la aproximación final
}
