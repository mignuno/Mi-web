
// Código para el efecto de máquina de escribir
window.onload = function () {
  const textElement = document.getElementById('myDescription');
  const text = 'Soy egresado de la Licenciatura en Tecnologías de la Información por la UDG y he continuado mi formación con un enfoque y pasión por el desarrollo web.';
  let index = 0;

  function addText() {
    if (index < text.length) {
      textElement.textContent += text.charAt(index);
      index++;
      setTimeout(addText, 50); 
    }
  }

  addText();
}





