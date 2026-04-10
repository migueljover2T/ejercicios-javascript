import usuarios from "./usuarios.js";




//ej 1
function usuariosActivos(lista) {
  return lista.filter(usuario => usuario.activo);
    
  ;
}

//console.log(usuariosActivos(usuarios));
const activos = usuariosActivos(usuarios);
console.log("activos: ")
activos.forEach(u => {
  console.log(u.nombre);
});

