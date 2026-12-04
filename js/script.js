// No momento em que a pagina abrir, serão
// executado os comandos a seguir:
// vamos adicionar um evento a janela do navegador.
// que irá observar a rolagem da página.
 
document.body.style.backgroundImage="url(../img/Citadel2.png)"
window.addEventListener("scroll",()=>{
    let pos = window.scrollY;
    console.log(pos);
    if(pos<1043){
        document.body.style.backgroundImage="url(../img/Citadel2.png)"
    }
    else if(pos < 2419){
        document.body.style.backgroundImage="url(../img/Choral.png)"
    }
    else if(pos < 3800){
        document.body.style.backgroundImage="url(../img/High.png)"
    }
        else if(pos < 5208){
        document.body.style.backgroundImage="url(../img/whispering.png)"
    }
        else{
        document.body.style.backgroundImage="url(../img/Cradle.png)"
    }

})