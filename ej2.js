import usuarios from "./usuarios.js";
//ej2
function nombresCiudades(lista) {
  return lista.map(usuario => {
    return usuario.nombre + " es de: " + usuario.domicilio.ciudad;

    
  });
}
console.log(nombresCiudades(usuarios));
