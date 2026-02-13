let indexEditandoRaca = null;
function mudaAba(aba){
    const abas = document.querySelectorAll(".aba");
    abas.forEach(function(elemento){
        elemento.style.display = "none";      
    });
    document.getElementById(aba).style.display = "block";
}
function adicionarRaca(){
    const racaResul = document.getElementById('racaResul');
    const nomeNovaRaca = document.getElementById('nomeNovaRaca');
    const defAtributo = document.querySelectorAll('.defAtributo');
    const nomeNovaRacaFormat = nomeNovaRaca.value.trim();

    if(nomeNovaRacaFormat ===''){
        racaResul.innerText="Nome não Pode esta Vazio";
        return;

    }
    let dadosRaca = {};
    let erro = false

    defAtributo.forEach(function(input){
        if(input.value === ""){
            erro = true;
        }
        dadosRaca[input.id] = Number(input.value);
    });

    if(erro){
        racaResul.innerText= "Nenhum atributo pode estar vazio.";
        return
    }

    const novaRaca={
        id: Date.now(),
        nome:nomeNovaRacaFormat,
        atributos:dadosRaca
    }

    let racas = JSON.parse(localStorage.getItem('racas')) || [];
    
    if(indexEditandoRaca === null){
        racas.push(novaRaca);
    }else{
        racas[indexEditandoRaca] = novaRaca;
        indexEditandoRaca=null;
        
        const salvaRaca = document.getElementById('salvaRaca');
        salvaRaca.innerText='Cadastrar Raça';
    }
    localStorage.setItem("racas",JSON.stringify(racas))
    listarRaca();
    racaResul.innerText="Salvo Com sucesso"
}

function listarRaca(){
    const listaRaca = document.getElementById('listaRaca');
    listaRaca.innerHTML='';
    let racas = JSON.parse(localStorage.getItem('racas')) ||[];

    racas.forEach(function(raca,index){
        
        const li = document.createElement('li');

        //botão de exclusão
        const editarBtn = document.createElement('button');
        editarBtn.innerHTML="Editar";
        editarBtn.onclick = () =>editarRaca(index);

        //botão de edição
        const exlcuirBtn = document.createElement('button');
        exlcuirBtn.innerHTML="Exluir";
        exlcuirBtn.onclick = () =>ExcluirRaca(index);

         li.innerHTML = `
            <strong>${raca.nome}</strong>
            (Vit: ${raca.atributos.defVitalidade},
            For: ${raca.atributos.defForca},
            Agi: ${raca.atributos.defAgil},
            Int: ${raca.atributos.defInt},
            Per: ${raca.atributos.defPercep},
            Car: ${raca.atributos.defCaris})
        `;

        li.appendChild(editarBtn);
        li.appendChild(exlcuirBtn);

        listaRaca.appendChild(li);
    });
}

function ExcluirRaca(index){
    const racaResul = document.getElementById('racaResul');
    let racas = JSON.parse(localStorage.getItem('racas')) || [];

    racas.splice(index,1);
    localStorage.setItem('racas',JSON.stringify(racas));
    listarRaca();
    racaResul.innerText="Excluido"
}

function editarRaca(index){
    let racas = JSON.parse(localStorage.getItem('racas')) || [];
    const salvaRaca = document.getElementById('salvaRaca');
    salvaRaca.innerText='Salvar Raça';

    const raca = racas[index];

    if(!raca) return;

    document.getElementById('nomeNovaRaca').value = raca.nome;

    document.getElementById('defVitalidade').value = raca.atributos.defVitalidade;
    document.getElementById('defForca').value = raca.atributos.defForca;
    document.getElementById('defAgil').value = raca.atributos.defAgil;
    document.getElementById('defInt').value = raca.atributos.defInt;
    document.getElementById('defPercep').value = raca.atributos.defPercep;
    document.getElementById('defCaris').value = raca.atributos.defCaris;

    indexEditandoRaca = index;
}

document.addEventListener("DOMContentLoaded", function(){
    listarRaca();
});