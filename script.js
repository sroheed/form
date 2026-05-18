function checkForm(f){
    event.preventDefault();
    console.log(f.elements['societe'].value)
    let societe = f.elements['societe'].value;
    let codePostal = f.elements['codePostal'].value;
    let personContacter = f.elements['personContacter'].value;
    let ville = f.elements['ville'].value;
    let email = f.elements['email'].value;
    
    if(!checkName(societe)){
        alert('nom invalid');
    }

    if(!checkName(personContacter)){
        alert('nom de contact person est invalid ');
    }

    if(!checkName(ville)){
        alert('nom de ville est invalid ');
    }

    if(!checkCodePostal(codePostal)){
        alert('Code postal est invalid');
    }

    if(!checkEmail(email)){
        alert('Email est invalid');
    }



}

function checkName(text){

        return /\S/.test(text);
}

function checkCodePostal(codePostal){
    return /^[0-9]{5}$/.test(codePostal)

}


function checkEmail(email){
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}