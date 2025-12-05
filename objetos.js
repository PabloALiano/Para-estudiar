/*const obtenerValorPropiedad = (objeto, propiedad) => {
   // Recibe un objeto y el nombre de una propiedad.
   // Devuelve el valor de esta propiedad.
   // Tu código:
   const a = objeto[propiedad];

   return a;
};
   const mamifero = {mascota: "perro"};

console.log(mamifero);*/


/*function actualizarValorPropiedad(objeto, propiedad, valor) {
   // Actualiza el valor de la propiedad del objeto recibidos en la función.
   // Retorna el objeto actualizado.
   // Tu código:
   objeto[propiedad] = valor;
   return objeto;
  
} 
const persona = {
  nombre: "Juan",
  edad: 28,
  profesion: "Profesor"
};
persona.edad = "30";
console.log(persona);  */


/*// Añade una nueva propiedad al objeto con su respectivo valor pasado por la función.
const agregarNuevaPropiedad = (objeto, propiedad, valor) => {
     objeto[propiedad] = valor;
return objeto
     
};
  const perro = {};
 perro.color = ["marrón"];
console.log(perro); */

// Verifica si el objeto posee la propiedad recibida.
   // Retorna true si la tiene, sino retorna false.
   // PISTA: puedes usar el método hasOwnProperty().
/*function verificarPropiedad(objeto, propiedad) {
     objeto[propiedad] = valor;
   return objeto;
  
}
var libro = { autor: 'Borges', genero: 'Policial', año: 1990 };
var tienePropiedad = libro.hasOwnProperty('nombre');  
console.log(tienePropiedad);  */

  // Lista y retorna todas las propiedades que posee el objeto recibido por la función.
  // PISTA: Puedes usar el método Object.keys().
/*const listarPropiedades = (objeto) => {
    objeto[propiedad] = valor;
    return objeto;

};
var libro = { autor: 'Borges', genero: 'Policial', año: 1990 };
var todasLasPropiedades = Object.keys(libro);
console.log(libro); */



// Cuenta y retorna el total de propiedades que tiene el objeto.
  // PISTA: Puedes iterarlo usando el bucle for-in.
/*const contarPropiedades = (objeto) => {
let contador = 0;
for(let propiedades in objeto){
    contador++;
}
return contador;
  
};
const persona = {
    nombre: "Lucia",
    edad: "23",
    nacionalidad: "argentina"
}
console.log(contarPropiedades(persona));  */

 // Debes crear un nuevo objeto con las propiedades "nombre" y "edad".
  // Ambas propiedades deben tener el valor correspondiente recibido por parámetro.
  // Además, agregar una propiedad con el nombre "meow".
  // La propiedad "meow" será una función que retorne el string: "Meow!".
  // Retornar el objeto.
/*function crearGato(nombre, edad) {
 let gato = {
    nombre: "piluso",
    edad: "3",
    meow: function() {
        return "Meow!";
    }
 }
  return gato;
}
let gato = crearGato("Pelusa", 3); //si es con "let" puedo usar la misma variable fuera de la función, con "const" tengo que generar otra
console.log(gato.nombre); 
console.log(gato.edad);   
console.log(gato.meow()); */


// Debes crear un nuevo objeto.
  // Este debe tener las propiedades: "nombre", "email" y "password" con sus respectivos valores.
  // Retorna el objeto creado.
/*function nuevoUsuario(nombre, email, password) {
const usuario = {
    nombre: "ismael",
    email: "isma@gmail.com",
    password: "santoyseña"
};
  return usuario;
}
const Ismael = nuevoUsuario("ismael", "isma@gmail.com", "santoyseña" );
console.log(Ismael); */


 // Recibirás un objeto por parámetro.
  // Debes agregarle una propiedad con el nombre recibido por parámetro.
  // Esta propiedad será igual al valor null.
  // Retornar el objeto.
/*function agregarPropiedad(objeto, propiedad) {
 objeto [propiedad] = null;
 return objeto
  
}
const persona = { nombre: "Juan" };
const personaActualizada = agregarPropiedad(persona, "apellido");

console.log(personaActualizada);*/

// El parámetro "metodo" es un string que coincide con el nombre de una propiedad del objeto recibido.
  // Esta propiedad contiene una función en su interior. Debes invocarla/ejecutarla.
  // NOTA: no necesitas retornar nada.
/*function invocarMetodo(objeto, metodo) {
  objeto[metodo]();
 
}
const perro = {
    saludar: function(){
        console.log("guau")
    }
}
invocarMetodo(perro, "saludar");  //forma de invocar la función
perro.saludar(); //otra manera de invocar la ()
perro["saludar"](); //otra forma de invcar () pero con bracket notation*/

// El parámetro "objetoMisterioso" posee una propiedad con el nombre "numeroMisterioso".
// Debes multiplicar este número por 5 y retornar el resultado.
/*function multiplicarNumeroDesconocidoPorCinco(objetoMisterioso) {
  return objetoMisterioso["numeroMisterioso"] * 5;
  
}
const objeto = {numeroMisterioso: 4};
console.log(multiplicarNumeroDesconocidoPorCinco(objeto));  */


// El parámetro "propiedad" es una propiedad del objeto que recibes.
  // Debes eliminarla del objeto y retornarlo finalmente.
/*function eliminarPropiedad(objeto, propiedad) {
  delete objeto[propiedad];
  return objeto;
  
}
const auto = {marca: "renault", modelo: "duster"}; 
const autoAchicado = eliminarPropiedad(auto, "modelo");
console.log(autoAchicado);   */

// Verifica si el "objetoUsuario", en su propiedad "email", posee un valor definido.
  // En ese caso, retorna true. Caso contrario, false.
/*function tieneEmail(objetoUsuario) {
 return !! objetoUsuario.email;    //!! para que retorne un booleano
  
}
console.log(tieneEmail({nombre: "Paula", edad: "32", email: "paula@gmail.com"})); */


// Verifica si el objeto recibido posee una propiedad con el mismo nombre que el parámetro "propiedad".
  // En ese caso, retorna true. Caso contrario, false.
/*function tienePropiedad(objeto, propiedad) {
  return !! objeto == propiedad;
 
}
const autos = {combustible:["nafta", "gnc", "diesel"], cilindros: "4"}
console.log(tienePropiedad(autos)); */

 // Verifica si la propiedad "password" del "objetoUsuario" coincide con el parámetro "password".
  // En ese caso, retorna true. Caso contrario, false.
/*function verificarPassword(objetoUsuario, password) {
 return objetoUsuario.password === password;

}
const usuario = {nombre: "pablo", password: "1908"};
console.log(verificarPassword (usuario, "1908")); */


// Reemplaza la contraseña guardada en la propiedad "password" del "objetoUsuario".
  // La nueva contraseña la recibes por parámetro.
  // Retornar el objeto. MI VERSION
/*function actualizarPassword(objetoUsuario, nuevaPassword) {
 objeto[propiedad] = valor;
 return objeto 
  
}
let objetoUsuario = {nombre:"joaquin", contraseña: "2345"};
let usuario = objetoUsuario.contraseña = "1987";
console.log(actualizarPassword(usuario));

//VERSION CORREGIDA
function actualizarPassword(objetoUsuario, nuevaPassword) {
  objetoUsuario.password = nuevaPassword;
  return objetoUsuario;
}

const objetoUsuario1 = { nombre: "joaquin", password: "2345" };
const usuarioActualizado = actualizarPassword(objetoUsuario, "1987");

console.log(usuarioActualizado); */


// El parámetro "objetoUsuario" tiene una propiedad llamada "amigos" igual a un arreglo.
// Debes agregar el "nuevoAmigo" al final de este arreglo.
// Retornar el objeto.
/*function agregarAmigo(objetoUsuario, nuevoAmigo) {
objetoUsuario.amigos.push(nuevoAmigo);
return objetoUsuario;
 
}
const usuario = {
  nombre:"Nancy",
  amigos: ["Luis", "Ana"]
}
const usuarioModificado = agregarAmigo(usuario, "Eugenia");
console.log(usuarioModificado);   */


 // El parámetro "objetoMuchosUsuarios" es un arreglo de objetos (usuarios).
  // Cada usuario tiene una propiedad llamada "esPremium".
  // Define esta propiedad de todos los usuarios como true.
  // Retornar el arreglo.
/*function pasarUsuarioAPremium(objetoMuchosUsuarios) {
 for(let i = 0; i < objetoMuchosUsuarios.length; i++){
  objetoMuchosUsuarios[i].esPremium = true;
 }
 return objetoMuchosUsuarios;
}
const usuarios = [
  {nombre: "Pablo", esPremium: false},
  {nombre: "Gabo", esPremium: false},
  {nombre: "Ivan", esPremium: false}
]
const resultado = pasarUsuarioAPremium(usuarios);
console.log(resultado);       */



  // El parámetro "objetoUsuario" tiene una propiedad llamada "posts" que es un arreglo.
  // Este arreglo contiene objetos (post).
  // Cada post posee una propiedad llamada "likes". Esta propiedad es un número.
  // Debes sumar los likes de todos los post y retornar el resultado.
 /*function sumarLikesDeUsuario(objetoUsuario) {
 const totalLikes = objetoUsuario.posts.reduce((acumulador, post) => { 
return acumulador + post.likes;},0);
 return totalLikes;
}
const usuario = {
  nombre: "Pablo",
posts: [
  {titulo: "post1", likes: 6},
  {titulo: "post2", likes: 4},
  {titulo: "post3", likes: 3},
]};
console.log(sumarLikesDeUsuario(usuario));   */



 // Agrega una propiedad al "objetoProducto" con el nombre "calcularPrecioDescuento".
  // Esta propiedad debe ser una función que multiplique el precio del producto por el porcentajeDeDescuento.
  // El "objetoProducto" posee una propiedad "precio" y una propiedad "porcentajeDeDescuento".
  // Luego debes restar del precio total del producto ese valor de descuento.
  // Retornar el precio final.
  // Ejemplo:
  // Precio ---> 10
  // PorcentajeDeDescuento ---> 0.2
  // Precio final ---> 8
/*function agregarMetodoCalculoDescuento(objetoProducto) {
objetoProducto.calcularPrecioDescuento = function() {
  const descuento = this.precio * this.porcentajeDeDescuento;
  const precioFinal = this.precio - descuento;
  return precioFinal;

} 
}
const producto = {
  precio: 10,
  porcentajeDeDescuento: 0.2
};
agregarMetodoCalculoDescuento(producto);
console.log(producto.calcularPrecioDescuento()); */


 // La función recibe dos argumentos "str1" y "str2" que son strings.
   // Determina si los dos strings son anagramas.
   // Devuelve true de ser así, sino retorna false.
   // IMPORTANTE: Un anagrama es una palabra que se forma
   // con las mismas letras que otra, pero en orden diferente.
/*function esAnagrama(str1, str2) {
 const palabra1 = str1.toLowerCase().split('').sort().join('');
 const palabra2 = str2.toLowerCase().split('').sort().join('');
 if(palabra1 === palabra2) return true;
 else return false; 
 
}
console.log(esAnagrama("roma", "amor"));   */


