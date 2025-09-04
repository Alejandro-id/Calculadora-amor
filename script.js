function calculateLove(){
    const name1 = document.getElementById("name1").value;
    const name2 = document.getElementById("name2").value;

    if(name1 && name2){
        const regsxSoloLetras = /^[A-Za-zÁÉÍÓÚáéíóúÑñÄËÏÖÜäëïöü\s]+$/;
        if(!regsxSoloLetras.test(name1) || !regsxSoloLetras.test(name2)){
            document.getElementById("result").style.color = "red";
        document.getElementById("result").textContent = "Los nombre no debe tener numeros";
        return;
    }

    const hash = (name1 + name2).split('').reduce((acc, char) => acc + char.charCodeAt(0),0);
   let lovePorcentage = hash % 101;

    if(lovePorcentage >90){
        confetti({
            particleCout: 150,
            spread: 8000,
            origin: {y: 0.6}
        })
    }
    document.getElementById("result").style.color = "green";
    document.getElementById("result").textContent = `Tienes un ${lovePorcentage}% de compatibilidad`;
}else{
    let mensaje = "Por favor ingresa ambos nombre";
    
    if(!name1 && name2) mensaje = "El primer nombre esta vacio";
    if(!name2 && name1) mensaje = "El segundo nombre esta vacio";

    const regexNumeros = /[0-9]/;
    if(name1 && regexNumeros.test(name1)) mensaje += "El primer nombre no debe tener numeros";
    if(name1 && regexNumeros.test(name2)) mensaje += "El suegumdo nombre no debe tener numeros";

    document.getElementById("result").style.color = "red";
        document.getElementById("result").textContent = mensaje;
}
}