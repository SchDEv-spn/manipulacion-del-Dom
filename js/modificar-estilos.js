//manipulaciond eestilos de un elemnto unico
// bacgount, color del texto, tamano de la funete, alineado al centro
const changeCositas = document.getElementById('estilo-unico');
changeCositas.style.color ="yellow"
changeCositas.style.fontSize = "45px"
changeCositas.style.background= "green"
////cambiar contenidos a elemnetos multiples teniendo en cuenta el contenersor padre
const changeEstilos = document.querySelectorAll('#estilos .caja');
 changeEstilos.forEach((changeEstilos, index)=>{
    changeEstilos.style.border ="2px solid blue"



 })
//manipulacion de clases 

changeCositas.classList.add("active");