const form = document.getElementById('formCriation');

//salvar o formulário pelo ID
form.addEventListener('submit', function(event) {
    event.preventDefault();
    const nome = document.getElementById('nome').value;
    const genero =this.querySelector('input[name="genero"]:checked').value;
    
    const dados = {
        nome: nome,
        genero: genero
    };
    localStorage.setItem('dadosCriacao', JSON.stringify(dados));
    console.log('Dados salvos com sucesso!');
});

function listarRaca(){
    const listaRaca = document.getElementById('racas');
    listaRaca.innerHTML='';
    let racas = JSON.parse(localStorage.getItem('racas')) ||[];

    racas.forEach(function(raca){
        
        const li = document.createElement('li');
        const radio = document.createElement('input');
        radio.value = raca.id;
        radio.type = 'radio';

        li.innerHTML = `
            <strong>${raca.nome}</strong>
            (Vit: ${raca.atributos.defVitalidade},
            For: ${raca.atributos.defForca},
            Agi: ${raca.atributos.defAgil},
            Int: ${raca.atributos.defInt},
            Per: ${raca.atributos.defPercep},
            Car: ${raca.atributos.defCaris})
        `;
        li.appendChild(radio);
        listaRaca.appendChild(li);
    });
}

document.addEventListener("DOMContentLoaded", function(){
    listarRaca();
});