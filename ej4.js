import usuarios from "./usuarios.js";
//ej4
function promedioActivos(lista){
  const activos = lista.filter (usuario => usuario.activo);
  let sumaEdad = 0
  activos.forEach(usuario => {
    sumaEdad += usuario.edad
  })
  const promedio = sumaEdad / activos.length
  return promedio
}

console.log(promedioActivos(usuarios))