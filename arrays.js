/*function devolverPrimerElemento(array) {
  // Retornar el primer elemento del arreglo recibido.
  return array[0];
} 
const miArray = [5, 4, 7, 9];
console.log(devolverPrimerElemento(miArray)); */

//const numeros = [10, 20, 30, 40, 50];

// Mostrá en consola el primer elemento
// Mostrá en consola el último elemento usando .length
//console.log(numeros[0]);
// console.log(numeros [numeros.length - 1]);


 // Retornar el último elemento del arreglo recibido.
  // Tu código:
/*function devolverUltimoElemento(array) {
 return array [array.length - 1];
}
const miArray = [8, 3, 10]
console.log(devolverUltimoElemento(miArray)); */

  // Retornar la longitud del arreglo recibido.
  // Tu código:

 // function obtenerLargoDelArray(array) {
  //const array = [4, 7 , 420, 8, "i"]; return [array.length];
//}

//console.log(obtenerLargoDelArray(array)); 


// Agrega el "elemento" al final del arreglo recibido.
  // Retorna el arreglo.
  // Tu código:
/*const nuevoArray = []
  function agregarItemAlFinalDelArray(array, elemento) {
  const clubes = ["river", "boca", "racing", "independiente"];
  clubes.push("san lorenzo"); return clubes;
}
console.log(agregarItemAlFinalDelArray(nuevoArray));*/

// Agrega el "elemento" al comienzo del arreglo recibido.
// Retorna el arreglo.
/*function agregarItemAlComienzoDelArray(array, elemento) {
const clubes = ["river", "boca", "racing", "independiente"];
clubes.unshift("san lorenzo"); return clubes;
}
const nuevoArray = [];
console.log(agregarItemAlComienzoDelArray(nuevoArray));*/


// Invierte el arreglo array recibido por argumento.
// Tu código:
/*function invertirArray(array) {
return array.reverse(); 
}
const numeros = [1, 2, 3, 4, 5];
console.log(invertirArray(numeros));*/

//otra opcion con bucle for
/*function invertirArray(array) {
  const invertido = [];
  for(let i = array.length -1; i >= 0; i-- ){
    invertido.push(array[i]);
  } return invertido;
}
const numeros = [1, 2, 3, 4]
console.log(invertirArray(numeros)); */

 // Ordena los elementos del areglo array de menor a mayor.
  // Devuelve el arreglo resultante.

/*function ordenarArray(array) {
    return array.sort((a, b) =>{
  return (a - b)})
 
}
const numeros = [14, 18, 5, 98, 8, 41];
console.log(ordenarArray(numeros)); */



 // Busca el número pasado por argumento dentro del array.
   // Si lo encuentras debes retornar el INDICE en el que se encuentra dentro del array.
   // Si no se encuentra, retorna -1.
/*function encontrarElemento(num, array) {
return array.indexOf(num); 
   
}
console.log(encontrarElemento(5, [3, 89, 5, 91, 735]));
console.log(encontrarElemento(82, [1, 82, 15])); */

// Devuelve un elemento aleatorio del arreglo array.
   // PISTA: Usa el método Math.random().
/*function obtenerElementoAleatorio(array) {
const indice = Math.floor(Math.random() * array.length)  
return array[indice];
   
}
const elementos = [15, [], "", "ds", 14];
console.log(obtenerElementoAleatorio(elementos)); */


// Devuelve el primer string con más de 5 caracteres en el array.
/*function obtenerPrimerStringLargo(array) {
return array.find((element) =>{
    return typeof element === "string" && element.length > 5;
})
}
const string = ["casa", "uva", "poliedro"];
console.log(obtenerPrimerStringLargo(string)); */

 // Duplica (multiplica x2) cada elemento del array de números.
  // Devuelve un array con los duplicados.
/*function duplicarElementos(array) {
 return array.map((element) => element * 2);
  }
 const paraDuplicar = [2, 5, 10]
  console.log(duplicarElementos(paraDuplicar)); */


  // Convierte a mayúsculas todos los strings del array.
  // Retorna el arreglo resultante.
/*function convertirStringAMayusculas(array) {
  return array.map((Element) => Element.toUpperCase()
   )
  
}
const string = ["casa", "pato"];
console.log(convertirStringAMayusculas(string)); */


// Devuelve un arreglo solo con los números pares presentes en el array.
/*function filtrarNumerosPares(array) {
    return array.filter((numero) => numero % 2 === 0)
    
}
console.log(filtrarNumerosPares([8, 17, 95, 68, 72, 197]));*/



// Cuenta y devuelve la cantidad de elementos mayores a 10 en el array de números.
  // Tu código:
/*function contarElementosMayoresA10(array) {
return array.filter((numeros) => numeros > 10) 
}
console.log(contarElementosMayoresA10([58, 4, 927, 6, 16, 3])); */



// Encuentra el índice del número más grande en el array de números.
  // Devuelve el valor de este índice.
/*function encontrarIndiceMayor(array) {
const max = Math.max(...array);  
 return array.findIndex((num) => num === max); // Buscamos su índice
}
 
console.log(encontrarIndiceMayor([2, 9, 6, 17])); */

  // Multiplica cada elemento del array por su índice.
  // Devuelve el nuevo arreglo con los resultados.
/*function multiplicarElementosPorIndice(array) {
return array.map((num, i) => num * i)
  
}
const nuevoArray = []
console.log(multiplicarElementosPorIndice([2, 3, 6, 1]));*/


// Suma todos los elementos de arrayOfNums y retorna el resultado. ejercicio 17
/*function agregarNumeros(arrayOfNums) {
return arrayOfNums.reduce((acumulador,num) => acumulador + num,0);
}

console.log(agregarNumeros([2, 5, 8]));   */

// Itera sobre los elementos del arreglo resultadosTest y devuelve el promedio de las notas.
/*function promedioResultadosTest(resultadosTest) {
const suma = resultadosTest.reduce((acumulador, num) => acumulador + num, 0);
const promedio = suma / resultadosTest.length; 
return Math.round(promedio);
}
console.log(promedioResultadosTest([8, 10, 7])); */
/*
let suma = 0;
for(let i = 0; i < resultadosTest.length; i++){
suma += resultadosTest[i]}
let promedio = suma / resultadosTest.length;
return Math.round(promedio);
}
console.log(promedioResultadosTest([8, 10, 7]));*/

 
// Usa la palabra clave `arguments` para multiplicar todos los argumentos y devolver el producto.
  // Si no se pasan argumentos retorna 0. Si se pasa un argumento, simplemente retórnalo.
  // [PISTA]: "arguments" es un arreglo.
/*function multiplicarArgumentos(...arguments) {
if(arguments.length === 0) return 0;
if(arguments.length === 1) return arguments;
return arguments.reduce((producto, num) => producto * num,1);


}
console.log(multiplicarArgumentos(2, 4, 8));

/*if(arguments.length === 0) return 0;

if (arguments.length === 1) return arguments;

let producto = 1
for (let i = 0; i < arguments.length; i++) {
    producto *= arguments[i];
}
 return producto*/

//ejercicio 20 
// Si todos los elementos del arreglo son iguales, retornar true.
  // Caso contrario, retornar false.
/* function todosIguales(array) {
return array.every((Element) => array[0] === array[1]);  
} 
console.log(todosIguales([5, 7, 5]));  */


// El array contiene algunos meses del año desordenados. Debes recorrerlo, buscar los meses "Enero",
  // "Marzo" y "Noviembre", guardarlos en un nuevo arreglo y retornarlo.
  // Si alguno de los meses no está, retornar el string: "No se encontraron los meses pedidos".
/*function mesesDelAño(array) {
const mesesBuscados = ["enero", "Marzo", "Noviembre"];
const mesesEncontrados = [];

for(let i = 0; i < array.length; i++){
 if (mesesBuscados.includes(array[i])){
  mesesEncontrados.push(array[i]);
 }
}
if(mesesEncontrados.length === 3){
  return mesesEncontrados;
}
else {return "No se encontraron los meses pedidos"};

}*/

// Devuelve un arreglo con los resultados de la tabla de multiplicar del 6 en orden creciente.
// Desde 0 al 60.
/*function tablaDelSeis() {
const resultados = [];

for (let i = 0; i <= 10; i++){
  (resultados.push(6 * i));
}
return resultados;

}
console.log(tablaDelSeis()); */

 
// Iterar en un bucle aumentando en 2 el número num recibido hasta un límite de 10 veces.
  // Guardar cada nuevo valor en un arreglo y retórnarlo.
  // Si en algún momento el valor de la suma y la cantidad de iteraciones coinciden, debe interrumpirse la ejecución 
  // y retornar el string: "Se interrumpió la ejecución".
/*function breakStatement(num) {
  const resultado = [];
  for(let i = 1; i <=10; i++){
    num += 2;
    if(num === i){
      return "Se interrumpió la ejecución";
    }
    resultado.push(num);
  }
  return resultado;
}
console.log(breakStatement(-2)); */

 // Iterar en un bucle aumentando en 2 el número num recibido hasta un límite de 10 veces.
  // Guardar cada nuevo valor en un array y retornarlo.
  // Cuando el número de iteraciones alcance el valor 5, no se suma ese caso y
  // se continúa con la siguiente iteración.
  // PISTA: Utiliza el statement 'continue'.
/*function continueStatement(num) {
 const resultado = [];
 for(let i = 0; i < 10; i++){
  num += 2;
  if(i === 5){
    continue;
  }
 
  resultado.push(num)
 }
 return resultado;
}
console.log(continueStatement(0)); */



  // La función recibe un array de numeros por argumento.
  // Devuelve la cantidad de números pares que hay en el array.
  // Evita los impares utilizando continue.
/*function contarParesConContinue(numeros) {
 let contador = 0;
 for(let i = 0; i < numeros.length; i++){
  if(numeros[i] % 2 !== 0){
    continue;
  }
  contador++; //solo entra si es par
 }
  return contador;
}
console.log(contarParesConContinue([6, 7, 8, 9, 22, 13, 56]));  */

// La función recibe un numero "n" y un array de números "secuencia" como argumentos.
// Devuelve el primer múltiplo de n que encuentres en la secuencia de números.
// Usa un break para detener el bucle una vez halles el múltiplo.
/*function encontrarPrimerMultiploDeN(n, secuencia) {
 let primerMultiplo = null;
 for(let i = 0; i < secuencia.length; i++){
  if(secuencia[i] % n === 0){
    primerMultiplo = secuencia[i]; //se asigna si encuentra el multiplo
    break;
  }
 }
 return primerMultiplo;
}
console.log(encontrarPrimerMultiploDeN(5, [15, 10]));   */


// El argumento "palabras" es un arreglo de strings. ejerc 27
  // Retorna un string donde todas las palabras estén concatenadas,
  // con un espacio entre cada palabra.
  // Ejemplo: ['Hello', 'world!'] -> 'Hello world!'.
/*function dePalabrasAFrase(palabras) {
return palabras.join(' ');  
}
console.log(dePalabrasAFrase(["La", "cabeza", "del", "pato"]));  */



// La función recibe un argumento "arr". ejerc 28
// Comprueba si este argumento es un array y si tiene al menos un elemento.
// Si es así, retorna true, de lo contrario, retorna false.

/*function esArrayNoVacio(arr) {

return Array.isArray(arr) && arr.length > 0;  isArrar metodo estatico del objeto global array
 no del prototipo de los array
   
 }
 console.log(esArrayNoVacio(["4", "a"])); */


  // La función recibe un argumento "numeros" correspondiente a un array de números. ejer 29
  // Encuentra el número faltante en una secuencia de números enteros consecutivos
  // y retórnalo.
  // Devuelve null si el array es vacío o si no hay números faltantes.
 /*function encontrarNumeroFaltante(numeros) {
 if(numeros.length === 0) return null;
 
 for(let i = 0; i < numeros.length -1; i++){
 
 if(numeros[i + 1] !== numeros[i] +1){
      return numeros[i] + 1;
    }
  }
 return null; 
 }
//[i + 1] accede al siguiente número en el array.
//[i] + 1 calcula el número que debería venir a continuación si no faltara ninguno

console.log(encontrarNumeroFaltante([1, 2, 3, 4, 6]));*/

//ejer 30
  // La función recibe un argumento "numeros" que es un array de números.
  // Retorna el primer elemento repetido que se encuentre en el array.
/*function encontrarElementoRepetido(numeros) {

  for(let i = 0; i < numeros.length -1; i++){
    for(let j = i + 1; j < numeros.length; j++){
     if(numeros[i] === numeros[j]){
      return numeros[i];
     }
    }
  }
  return null;
}
console.log(encontrarElementoRepetido([10, 12, 25, 48, 91, 12, 24]));  */

//ejerc 31
// La función recibe un argumento "texto" que es un string.
  // Tu objetivo es invertir el string y devolver el string invertido.
/*function invertirTexto(texto) {
 return texto.split('').reverse().join('');
 
}
console.log(invertirTexto("pelota")); */



// La función recibe un argumento "string".   ejerc 32
  // Verifica si este string es palíndromo o no.
  // Retorna true si lo es, caso contrario, retorna false.
  // IMPORTANTE: Un palíndromo es una palabra o frase
  // que se lee igual hacia adelante que hacia atrás.
/*function esPalindromo(string) {
 const invertido = string.split('').reverse().join('');
 return string === invertido; 

}
console.log(esPalindromo("oso"));   */


 // Esta función debe combinar de forma alternada cada caracter de cada string.
  // La función recibe 3 argumentos. Solo debe contabilizar aquellos que NO esten vacíos.
  // Los strings pueden tener cualquier tamaño.
  // EJEMPLOS
  // combine("abc", "", "123") == "a1b2c3"
  // combine("abc", "12345", "") == "a1b2c345"
  // combine("abc", "12345", "67") == "a16b27c345"
  

function combine(str1, str2, str3) {
let strings = [str1, str2, str3].filter(str => str.length > 0);
  let resultado = '';
  let maxLenght = Math.max(...strings.map(str => str.length));

  for(let i = 0; i < maxLenght; i++){
    for(let str of strings){
      if(str[i]){
        resultado += str[i]
      }
    }
  }
return resultado;

}
console.log(combine("abc", "12345", "67"));    