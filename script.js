 const btnAumentar = document.getElementById("aumentar")

 let contador=0;
 const mostrarValor = document.getElementById("contador")

        btnAumentar.addEventListener ("click", function aumentaValor(){
            contador=contador+1;
            actuContador();
        })

function actuContador(){
    mostrarValor.textContent = contador;
}