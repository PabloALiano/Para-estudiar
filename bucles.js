//imprimir números del 1 al 10//

//for (let i = 1; i <= 10; i++){
//     console.log(i);
//}
/*let suma = 0;
for (let i = 0; i <= 20; i += 2) {
    suma += i; console.log(suma);
}*/

//Imprimí los números del 10 al 1 (en orden descendente).
/*let i = 10
while (i >= 1){
    console.log(i);i--;
}*/

//Imprimí los múltiplos de 3 hasta llegar a 30.

/*let i = 3;
do {
console.log(i);i += 3;
}
while (i <= 30); */

//Mostrá el día de la semana según un número (1 a 7).
/*let dia = 4;
switch (dia) {
    case 1: console.log("lunes");
    break;
    case 2: console.log("martes");
    break;
    case 3: console.log("miercoles");
    break;
    case 4: console.log("jueves");
    break
    case 5:
    console.log("Viernes");
    break;
  case 6:
    console.log("Sábado");
    break;
  case 7:
    console.log("Domingo");
    break;
    default:
        (console.log("número invalido"));

}*/

/*let i = 1;

while (i < 5) {
  console.log(i); i++;
  
}*/

/*let numero = 7;

for (let i = 1; i <= 10; i++) {
  console.log(`${numero} x ${i} = ${numero * i}`);
}*/

/*function mayoriaDeEdad(edad) {
  return edad >= 18 ? "Allowed" : "Not allowed";
}

 console.log(mayoriaDeEdad(16));
    // Determinar si la persona puede ingresar al evento según su edad.
  // Si tiene 18 años o más, retorna el string: "Allowed".
  // Caso contrario: "Not allowed".
  // Tu código:*/

  /*function obtenerMayor(x, y) {
 if (x >= y) {return x;} 
 else return y; 
}
console.log(obtenerMayor(7, 5));
// "x" e "y" son números enteros.
  // Retorna el número más grande.
  // Si son iguales, retornar cualquiera de los dos.
  // Tu código:*/

 /* function tieneTresDigitos(num) {
 return Math.abs(num) >= 100 && Math.abs(num) <= 999;
}
console.log(tieneTresDigitos(235));
// Si el número recibido tiene tres dígitos, retorna true.
  // Caso contrario, retorna false.
  // Tu código:*/

/*function conection(status) {
if(status === 1) {
    return "Online";
} else if(status === 2) {
    return "Away";
} else return "Offline";
}
console.log(conection(2));*/
 // El argumento "status" representa el estado de conexión de un usuario.
  // Si el estado es igual a 1, el usuario está "Online".
  // Si el estado es igual a 2, el usuario está "Away".
  // De lo contrario, presumimos que el usuario está "Offline".
  // Retornar el estado de conexión del usuario.
  // Tu código:
/*function conection(status){
    switch(status) {
        case 1: return "Online";
        case 2: return "Away";
        default: return "Ofline";
    }
    
}
console.log(conection(5));*/

// Retornar true si "num" es 10 o 5.
  // De lo contrario, retornar false.
  // Tu código:
/*function esDiezOCinco(num) {
if (num ===10 || num === 5) {
    return true;
} else return false
}
console.log(esDiezOCinco(4));*/

// Si "num" es divisible entre 3, retorna "fizz".
  // Si "num" es divisible entre 5, retorna "buzz".
  // Si "num" es divisible entre 3 y 5 (ambos), retorna "fizzbuzz".
  // De lo contrario, retorna false.
  // Tu código:
 /* function fizzBuzz(num) {
switch(true){
    case num % 3 === 0: return "fizz";
    case num % 5 === 0: return "buzz";
    case num % 3 === 0 && num % 5 === 0: return "fizzbuzz";
    default: return false;
}
  }
  console.log(fizzBuzz(15));*/
  //EN EL CASO ANTERIOR HAY QUE USAR TRUE PORQUE SWITCH COMPARA VALORES EXACTOS, NO VALORES BOOLEANOS PERO SI SE PUEDE FORZAR CON TRUE

 
 // La función recibe un "numero" entre 1 y 7 por argumento.
  // Devuelve el día de la semana correspondiente a este número,
  // por ejemplo, 1 para "Lunes", 2 para "Martes", etc.
  // El día devuelto debe tener mayúscula inicial y no llevar tilde.
  // Si el número no corresponde a un día de la semana, retorna
  // el string "No es un dia de la semana"
  // Tu código: let dia = 3;
 /* function obtenerDiaSemana(numero) {
  switch (dia) {
    case 1: return ("Lunes");
    break;
    case 2: return ("Martes");
    break;
    case 3: return ("Miercoles");
    break;
    case 4: return ("Jueves");
    break;
    case 5: return ("Viernes");
    break;
    case 6: return ("Sabado");
    break;
    case 7: return ("Domingo");
    break;
    default: return ("No es un dia de la semana");
  }
}
console.log(obtenerDiaSemana(3));*/

 // Dados dos argumentos "a" y "b", devuelve el producto de todos
  // los números entre a y b (inclusive).
  // Tu código:
/*function productoEntreNúmeros(a, b) {
  //Se inicia el producto en 1, porque es el elemento neutro de la multiplicación.
    let producto = 1;

  // Aseguramos que a sea menor que b
  let inicio = Math.min(a, b);
  let fin = Math.max(a, b);

  for (let i = inicio; i <= fin; i++) {
    producto *= i;
  }

  return producto;
}
console.log(productoEntreNúmeros(1, 4))*/

  // La función recibe un número "n" por argumento.
  // Devuelve la suma de todos los números desde 1 hasta n.
  // Tu código:
/*function sumarHastaN(n) {
let suma = 0;
for (let i = 0; i <=n; i++) {
    suma += i;
}
return suma;
}
console.log(sumarHastaN(5));*/

// La función recibe un numero n por argumento.
   // Devuelve la suma de todos los números desde 1 hasta n.
   // Si la suma supera a 100, detén el bucle usando break.
   // Tu código:
/*function sumarHastaNConBreak(n) {
    let suma = 0;
    for (let i = 0; i <= n; i++){
        suma += i;
        if(suma > 100){
            break;
        }
    }
    return suma;
}
console.log(sumarHastaNConBreak(17));*/
 
 
 // Aumenta el valor de "num" recibido en 5 hasta un límite de 8 veces.
  // Retorna el valor final.
  // PISTA: Utiliza el bucle do-while.
  // Tu código:
/*function doWhile(num) {
 let i = 0;
 do {num += 5; i++;
 }
 while (i <= 8);
 return num;
}
console.log(doWhile(5));*/

for(let i = 10; i>=1; i--){ 
console.log("Paso: " + i)};