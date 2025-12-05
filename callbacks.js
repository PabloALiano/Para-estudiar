// Invoca/ejecuta el callback `cb`.
// // NOTA: no debes retornar nada.
/*function invocarCallback(cb) { 
cb();}*/

// Aplica la función de callback al string y devuelve el resultado.
// La función de callback se encargará de recibir el string y devolverlo con los cambios.
/*function cambiarCadena(string, callback) {
    return callback(string);
   
}
console.log("pablo"); */


  // En este ejercicio recibirás dos números y un callback.
  // El callback realiza una operación matemática, por lo que necesita de los dos números.
  // Retorna el resultado del callback pasándole por valores los números num1 y num2.
/*function operacionMatematica(num1, num2, cb) {
  return cb(num1, num2); // Pasás los dos números al callback
}

let resultado = (a, b) => {         //callback como función flecha
  return a + b;
}

console.log(operacionMatematica(7, 3, resultado)); */


/*function sumarArray(arrayOfNumbers, cb) {
   // Recibes un arreglo de números y un callback.
   // Suma todos los números del arreglo.
   // Este resultado debes pasárselo como argumento al callback recibido.
   // NOTA: no debes retornar nada.
  const suma = arrayOfNumbers.reduce((acumulador, num) => acumulador + num,0);
  cb(suma) 
}

// Llamada con callback que imprime la suma
sumarArray([2, 9], function(resultado) {
  console.log(`La suma es:${resultado}`);  // 👉 Esto muestra: La suma es: 11
});   */


// Recibes un arreglo y un callback.
// Itera sobre el arreglo y por cada elemento iterado, ejecuta el callback con este valor.
 /*function forEach(array, cb) {
  for(let i = 0; i <array.lenght; i++){
    cb(array[i]);
  }
}   */


/*function operarConArray(array, cb) {
  const suma = array.reduce((acc, num) => acc + num, 0);
  const resultado = cb(suma);
  return resultado;
}
const resultadoFinal = operarConArray([3, 4], function(suma) {
  return `La suma es: ${suma}`;
});
console.log(resultadoFinal);*/


//callback que trasnforma el resultado
/*function operarConArray(array, cb) {
  const suma = array.reduce((acc, num) => acc + num, 0);
  const resultado = cb(suma);
  return resultado;
}*/

// Callback que lo multiplica por 10
/*const final = operarConArray([1, 2, 3], function(x) {
  return x * 10;
});

console.log(final); // 👉 60 */

//Callback con arrays de strings
/*function procesarPalabras(palabras, cb) {
  return palabras.map(cb); // Aplica el callback a cada palabra
}

function enMayusculas(palabra) {
  return palabra.toUpperCase();
}

console.log(procesarPalabras(["sol", "luna", "mar"], enMayusculas));  */


  // Itera sobre el arreglo y por cada elemento, pasárselo como argumento al callback.
  // Tiene que guardar el resultado devuelto por el callback en cada elemento dentro de un nuevo arreglo.
  // Retorna el nuevo arreglo.
 /*function map(array, cb) {
const nuevoArray = [];
for(let i = 0; i < array.lenght; i ++){
  const resultado = cb(array[i]);
  nuevoArray.push(resultado)
}
return nuevoArray;
}   */

 // Debes identificar todos los elementos el arreglo que comiencen con la letra "a".
   // Luego retorna un nuevo arreglo con estos elementos.
function filter(arrayOfStrings) {
const resultado = [];
for(let i = 0; i < arrayOfStrings.length; i++){
  if(arrayOfStrings[i].charAt(0).toLowerCase() === "a"){
    resultado.push(arrayOfStrings[i]);
  }
}  
 return resultado;
}
console.log(filter(["avión", "tren", "auto", "barco", "bicicleta"]));


