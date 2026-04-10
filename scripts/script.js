document.getElementById("formularioAdocao").addEventListener("submit", function (e) {

    let nome = document.getElementById("nome").value;
    if (nome.length < 3) return alert("Insira um nome válido");

    let email = document.getElementById("email").value;
    if (!email.includes("@")) return alert("Insira um email válido!");

    let tel = document.getElementById("tel").value;
    let telLimpo = tel.replace(/\D/g, "");
    if (telLimpo.length < 8) return alert("Insira um telefone válido");

    let CPF = document.getElementById("CPF").value;
    if (CPF.length < 11) return alert("Insira um CPF válido");

    let idade = document.getElementById("idade").value;
    if (idade < 18) {
        e.preventDefault();
        return alert("A sua idade não é válida para a adoção!");
    }

    let cidade = document.getElementById("cidade").value;
    if (!cidade) return alert("Insira uma cidade válida!");

    let moradia = document.getElementById("moradia").value;
    if (moradia === "") return alert("Insira uma opção válida!");

    let quintal = document.querySelector('input[name="quintal"]:checked');
    if (!quintal) return alert("Insira uma opção válida!");

    let pet = document.querySelector('input[name="pet"]:checked');
    if (!pet) return alert("Insira uma opção válida!");
    if (pet.value === "nao") return alert("Caso seja necessário, você pode solicitar o acompanhamento para o cuidado do animal!");

    let horas = parseInt(document.getElementById("horas").value);
    if (isNaN(horas)) return alert("Insira um valor válido!");

    let motivo = document.getElementById("motivo").value;
    if (motivo.length < 10) return alert("Insira um motivo maior!");

    let termo = document.querySelector('input[name="termo"]:checked');
    if (!termo) {
        e.preventDefault();
        return alert("Aceite os termos para enviar o formulário");
    }
    if (moradia === "apartamento" && quintal.value === "sim") {
        return alert("As informações não condizem, se você tem apartamento não é possível ter quintal.");
    }

    if (motivo.includes("não tenho condição financeira")) {
        return alert("Revise e pense muito bem antes de adotar, isso pode ser prejudicial para você e para o animal!");
    }

    let motivosInvalidos = ["quero", "porque sim", "sim", "adotar"];
    if (motivosInvalidos.includes(motivo.toLowerCase())) {
        e.preventDefault();
        return alert("Motivo inválido!");
    }

    return alert("Obrigado por sua solicitação!\nEm breve você receberá uma confirmação da adoção\nDados para confirmação:\nNome: " + nome + "\nTelefone: " + tel + "\nE-mail: " + email + "\nCidade: " + cidade);
});

document.getElementById("moradia").addEventListener("change", function (e) {


    if (this.value === "apartamento") {
        aceitaPet.innerHTML = `
            <br>
            <label for="aceitaPet"> O apartamento aceita pets? </label><br>
            <input type="radio" name="aceitaPet" value="sim"> Sim
            <input type="radio" name="aceitaPet" value="nao"> Não
        `;
    } else if (this.value === "casa") {
        aceitaPet.innerHTML = `
            <br>
            <label for="quintalSeguro"> O quintal da sua casa é seguro? </label><br>
            <input type="radio" name="quintalSeguro" value="sim"> Sim
            <input type="radio" name="quintalSeguro" value="nao"> Não
        `;
        let quintalSeguro = document.querySelector('input[name="quintalSeguro"]:checked');
        if (!quintalSeguro) {
            e.preventDefault();
            return alert("Informe se o quintal é seguro!");
        }
    } else {
        aceitaPet.innerHTML = "";
    }


});

document.getElementById("horas").addEventListener("input", function (e) {

    let horas = Number(this.value);
    let campo = document.getElementById("campoJustificativa");

    if (horas > 8) {
        campo.innerHTML = `
        <br>
            <label>Por que o animal ficará tanto tempo sozinho?</label><br>
            <textarea id="justificativa"></textarea>
        `;
        let justificativa = document.getElementById("justificativa");
        if (!justificativa || justificativa.value.trim() === "") {
            e.preventDefault();
            return alert("Explique por que o animal ficará mais de 8 horas sozinho!");
        }
    } else {
        campo.innerHTML = "";
    }
});

document.getElementById("CPF").addEventListener("input", function (e) {

    let CPFs = ["12345678901", "98765432100", "11122233344", "55566677788", "00011122233", "24681357902", "13579246801", "99988877766", "10101010101", "20202020202"
    ];

    let cpfDigitado = document.getElementById("CPF").value.replace(/\D/g, "");

    if (CPFs.includes(cpfDigitado)) {
        e.preventDefault();
        return alert("o CPF já foi cadastrado, insira outro!");
    }
});