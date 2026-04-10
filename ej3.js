import usuarios from "./usuarios.js";
//ej3

function agruparPorCiudad(lista) {
  const resultado = {};

  lista.forEach(usuario => {
    const ciudad = usuario.domicilio.ciudad;
    if (!resultado[ciudad]) {
      resultado[ciudad] = [];
    }
    resultado[ciudad].push(usuario.nombre);

  });

  return resultado;
}

console.log(agruparPorCiudad(usuarios));