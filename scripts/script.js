document.getElementById("formularioAdocao").addEventListener("submit", function(e){

    let nome = document.getElementById("nome").value;
    if(nome.length < 3) return alert("Insira um nome válido");
    
    let email = document.getElementById("email").value;

    let tel = document.getElementById("tel").value;
    if(tel.length < 8) return alert("Insira um telefone válido");

    let CPF = document.getElementById("CPF").value;
    if(CPF.length < 11) return alert("Insira um CPF válido");

    let idade = document.getElementById("idade").value;
    if(idade < 18) return alert("A sua idade não é válida para a adoção!");
    
    let quintal = document.querySelector('input[name="quintal"]:checked');

})