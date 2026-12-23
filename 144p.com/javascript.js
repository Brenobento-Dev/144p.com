const imagem = document.getElementById("imagem")
const resolucao = document.getElementById("resolucao")

resolucao.addEventListener("change", function() {

    console.log(resolucao.value);

    if (resolucao.value == "144") {

        imagem.src= "fotos/144p.webp";

    } else if (resolucao.value == "240") {

        imagem.src= "fotos/240.webp";

    } else if (resolucao.value == "360") {

        imagem.src= "fotos/360.webp";

    } else if (resolucao.value == "720") {

        imagem.src= "fotos/720.webp";

    } else if (resolucao.value == "1080") {

        imagem.src= "fotos/1080p.webp";
    }   


});