let peliculas = [
]
let lista = document.querySelector('.lista')
let input = document.querySelector('.input')
let formulario = document.querySelector('.formulario')
let botones = document.querySelectorAll('.btn')
let lider = document.querySelector('.lider')
let peliculaLider = document.createElement('h4')
lider.textContent = 'No hay peliculas registradas'

const dibujarElementos = (pelicula) => {
    let divPelicula = document.createElement('div')
    let nombre = document.createElement('h2')
    let votos = document.createElement('h4')
    let botonVotar = document.createElement('button')
    let botonEliminar = document.createElement('button')
    botonEliminar.setAttribute('class', 'eliminar btn btn-primary mt-3')
    botonVotar.setAttribute('class', 'votar btn btn-primary mt-3')
    divPelicula.className = 'mt-2 m-b2 d-flex justify-content-around flex-column card p-5 w-75 bg-secondary'
    botonEliminar.textContent = 'Eliminar'
    botonVotar.textContent = 'Votar'
    botonVotar.setAttribute('id', pelicula.id)
    botonEliminar.setAttribute('id', pelicula.id)
    nombre.textContent = pelicula.nombre
    votos.textContent = 'votos: ' + pelicula.votos
    divPelicula.append(nombre)
    divPelicula.append(votos)
    divPelicula.append(botonVotar)
    divPelicula.append(botonEliminar)
    return divPelicula
}
const dibujarTodo = () => {
    lista.innerHTML = ''
    for (let i = 0; i < peliculas.length; i++) {
        lista.append(dibujarElementos(peliculas[i]))
    }
let resultado = buscarLider(peliculas)
        if(resultado=='nada'){
            lider.textContent = 'Ninguna'
        }else{
            lider.textContent= resultado.nombre
        }
}
const buscarLider = (pelicula) => {
    let votos = 0
    let peliculaLider = {}
    for (let j = 0; j < pelicula.length; j++) {
        if (pelicula[j].votos > votos) {
            votos = pelicula[j].votos
            peliculaLider = pelicula[j]
        }
    }
    if(votos == 0){
    return 'nada'    
    }
    return peliculaLider
}
formulario.addEventListener('submit', (event) => {
    event.preventDefault
    if (input.value != '') {
        if (peliculas.length > 0) {
            peliculas.push({ nombre: input.value, id: (peliculas[peliculas.length - 1].id) + 1, votos: 0 })
        } else {
            peliculas.push({ nombre: input.value, id: 0, votos: 0 })

        }
        dibujarTodo()
    }
    input.value = ''
})
lista.addEventListener('click', (event) => {
    if (event.target.classList.contains('eliminar')) {
        // console.log(event.target.parentElement)
        event.target.parentElement.remove()
        peliculas = peliculas.filter(id => id.id != event.target.id)
        console.log(peliculas)
        dibujarTodo()
    } else if (event.target.classList.contains('votar')) {
        peliculas.forEach(voto => {
            if (event.target.id == voto.id) {
                voto.votos += 1
                dibujarTodo()
            }
        })

    }
})

if (lista.length > 0) {
    dibujarTodo()
}