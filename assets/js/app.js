
const baseEndpoint = 'https://api.github.com';
const usersEndpoint = `${baseEndpoint}/users`;
// Endpoints de la API de 
const $n = document.querySelector('.user-name');
const $b = document.querySelector('.user-blog');
const $l = document.querySelector('.user-location');
//referencia a los selectores y les agrege user apra evirar confusion 

async function displayUser(username) {
//la funcion es asincronica para que muestre los datos
//se coloca para el manejo de si puede realizar la funcion sino pase el error
try{
  // el cargando va a mandar el usuario que espere
  $n.textContent = 'cargando...';
  $b.textContent = '';//para limpiar campos
  $l.textContent ='';//para limpiar campos
// Realizar la petición a la API async y 'await' para esperar la respuesta de la promesa 'fetch'.
  const response = await fetch(`${usersEndpoint}/${username}`);

  const data = await response.json();//la respuesta del await va a ser un json
  
  if (!response.ok){
    throw new Error(`Error:${data.message || 'No se pudo obtener el Usuario'}`);
  }
    console.log(data);
//asignar valores del data a los elementos del dom
      $n.textContent=data.name;
      $b.textContent=data.blog;
      $l.textContent=data.location;
  } catch (err){
    // Capturar y manejar cualquier error que ocurra durante la petición o el procesamiento.
    handleError(err);
  }

}

function handleError(err) {
  console.log('OH NO!');
  console.log(err);
  // Asigna el mensaje de error al elemento de nombre para que el usuario lo vea
  n.textContent = `Algo salió mal: ${err}`
}

displayUser('stolinski').catch(handleError);