document.getElementById("formularioAdocao").addEventListener("submit", function(e){

    let nome = document.getElementById("nome").value;
    if(nome.length < 3) return alert("Insira um nome válido");

    let email = document.getElementById("email").value;
    if (!email.includes("@")) return alert("Insira um email válido!");

    let tel = document.getElementById("tel").value;
    if(tel.length < 8) return alert("Insira um telefone válido");

    let CPF = document.getElementById("CPF").value;
    if(CPF.length < 11) return alert("Insira um CPF válido");

    let idade = document.getElementById("idade").value;
    if(idade < 18) {
        event.preventDefault(); 
        return alert("A sua idade não é válida para a adoção!");
    } 

    let cidade = document.getElementById("cidade").value;
    if(!cidade) return alert("Insira uma cidade válida!");

    let moradia = document.getElementById("moradia").value;
    if(moradia === "") return alert("Insira uma opção válida!");

    let quintal = document.querySelector('input[name="quintal"]:checked');
    if(!quintal) return alert("Insira uma opção válida!");

    let pet = document.querySelector('input[name="pet"]:checked');
    if(!pet) return alert("Insira uma opção válida!");
    if(pet.value === "nao") return alert("Caso seja necessário, você pode solicitar o acompanhamento para o cuidado do animal!");

    let horas = parseInt(document.getElementById("horas").value);
    if(isNaN(horas)) return alert("Insira um valor válido!");

    let motivo = document.getElementById("motivo").value;
    if(motivo < 10) return alert("Insira uma justificativa maior!");

    let termo = document.querySelector('input[name="termo"]:checked');
    if(!termo) {
        event.preventDefault(); 
        return alert("Aceite os termos para enviar o formulário"); 
    }
});

document.getElementById("moradia").addEventListener("change", function(e) {

   
    if (moradia.value === "apartamento") {
        aceitaPet.innerHTML = `
            <br>
            <label for="aceitaPet"> O apartamento aceita pets? </label><br>
            <input type="radio" name="aceitaPet" value="sim"> Sim
            <input type="radio" name="aceitaPet" value="nao"> Não
        `;
    } else if(moradia.value === "casa"){
        aceitaPet.innerHTML = `
            <br>
            <label for="aceitaPet"> O quintal da sua casa é seguro? </label><br>
            <input type="radio" name="quintalSeguro" value="sim"> Sim
            <input type="radio" name="quintalSeguro" value="nao"> Não
        `;
    } else {
        aceitaPet.innerHTML = "";
    }

});

document.getElementById("horas").addEventListener("input", function(e) {

    let horas = Number(this.value);
    let campo = document.getElementById("campoHoras");

    if (horas > 8) {
        campo.innerHTML = `
        <br>
            <label>Por que o animal ficará tanto tempo sozinho?</label><br>
            <textarea id="justificativa"></textarea>
        `;
    } else {
        campo.innerHTML = "";
    }
});

document.getElementById("CPF").addEventListener("input", function(e) {

    let CPFs = [
    "12345678901",
    "98765432100",
    "11122233344",
    "55566677788",
    "00011122233",
    "24681357902",
    "13579246801",
    "99988877766",
    "10101010101",
    "20202020202"
];
    let cpfDigitado = document.getElementById("CPF").value;

if (CPFs.includes(cpfDigitado)){
    event.preventDefault(); 
    return alert("o CPF já foi cadastrado, insira outro!");
}
});