function iniciarArrastre(evento) {
    //dataTraser.setData() se utiliza para almacenar información en la cache del navegador 
    //trim() se utiliza para eliminar espacios al inicio de y al final de un string
    evento.dataTransfer.setData("text/plain", evento.target.textContent.trim());
}

let questions, posicion = 0; 
document.addEventListener("DOMContentLoaded", () => {
    questions = [
        {qleft: '1.', qright: 'some books on the shelf.', answer: '', correct: 'THERE ARE'},
        {qleft: '2.', qright: 'very little money left in the box.', answer: '', correct: 'THERE IS'},
        {qleft: '3.', qright: 'only one tudent left in the lab now.', answer: '', correct: 'THERE IS'},
        {qleft: '4.', qright: 'very few people an the conference.', answer: '', correct: 'TEHERE ARE'},
        {qleft: '5.', qright: 'no more milk in the jug.', answer: '', correct: 'THERE IS'},
        {qleft: '6.', qright: 'no more cassettes in the box.', answer: '', correct: 'THERE ARE'},
        {qleft: '7.', qright: 'no time left.', answer: '', correct: 'THERE IS'},
        {qleft: '8.', qright: 'several helicopters in the airfield', answer: '', correct: 'THERE ARE'},
        {qleft: '9.', qright: 'some letters fo you on the desk.', answer: '', correct: 'THERE ARE'},
        {qleft: '10.', qright: 'a lot of mistakes in your composition.', answer: '', correct: 'THERE ARE'}
    ];

    mostrarPregunta(posicion); 

    document.getElementById('btnprev').addEventListener('click', () => {
        if(posicion !=0)
            posicion--;
            mostrarPregunta(posicion)
    })

    document.getElementById('btnnext').addEventListener('click', () => {
        if(posicion != questions.length-1 ){
            posicion++;
            mostrarPregunta(posicion)
        }
    })
    document.getElementById('btnfinalizar').addEventListener('click', () => {

 let correctas = 0;
 let incorrectas = 0;

    questions.forEach(question => {
        if(question.answer.trim() == question.correct){
            correctas++;
        }else{
            incorrectas++;
        }
    });

 let mensaje = "";

    if(correctas == questions.length){
        mensaje = "Excelente, todas tus respuestas son correctas.";
    }
    else if(correctas >= 5){
        mensaje = "Buen trabajo, tienes más respuestas correctas que incorrectas.";
    }
    else{
        mensaje = "Sigue practicando, necesitas mejorar tus respuestas.";
    }

    document.getElementsByClassName('question')[0].innerHTML = `
        <h2>Resultado</h2>
        <p>Respuestas correctas: ${correctas}</p>
        <p>Respuestas incorrectas: ${incorrectas}</p>
        <h3>${mensaje}</h3>
    `;
    document.getElementById('btnprev').style.display = "none";
    document.getElementById('btnnext').style.display = "none";
    document.getElementById('btnfinalizar').style.display = "none";
    document.getElementById('opciones').style.display = "none";
});

})    

function mostrarPregunta(posicion) {
    const question = document.getElementsByClassName('question')[0]
    question.innerHTML= `
    <p>${questions[posicion].qleft}</p>
    <input type="text" id="q1" name="q1" value="${questions[posicion].answer}" readonly ondrop="soltarTexto(event)"  ondragover="permitirSoltar(event)">
    <p>${questions[posicion].qright}</p>
    `;
    if(posicion == questions.length - 1){
    document.getElementById('btnnext').style.display = "none";
    document.getElementById('btnfinalizar').style.display = "block";
    }
    else{
    document.getElementById('btnnext').style.display = "block";
    document.getElementById('btnfinalizar').style.display = "none";
}
}

function permitirSoltar(evento) {
    evento.preventDefault();
}

function soltarTexto(evento) {
    evento.preventDefault();

    const datos = evento.dataTransfer.getData("text/plain")
    questions[posicion].answer = datos;
    evento.target.value = datos; 
}

