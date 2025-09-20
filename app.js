// Amigo Secreto - Lógica de programación

// Array para almacenar los nombres de los amigos
let listaAmigos = [];

/**
 * Función para agregar un amigo a la lista
 */
function agregarAmigo() {
    // Obtener el valor del input
    const inputAmigo = document.getElementById('amigo');
    const nombreAmigo = inputAmigo.value.trim();
    
    // Validar que no esté vacío
    if (nombreAmigo === '') {
        alert('Por favor, ingresa un nombre válido');
        return;
    }
    
    // Agregar el nombre a la lista
    listaAmigos.push(nombreAmigo);
    
    // Limpiar el input
    inputAmigo.value = '';
    
    // Actualizar la lista visual
    actualizarListaAmigos();
    
    // Enfocar el input para seguir agregando
    inputAmigo.focus();
}

/**
 * Función para actualizar la lista visual de amigos
 */
function actualizarListaAmigos() {
    const listaElemento = document.getElementById('listaAmigos');
    listaElemento.innerHTML = '';
    
    // Crear elementos de lista para cada amigo
    listaAmigos.forEach((amigo, index) => {
        const li = document.createElement('li');
        li.textContent = amigo;
        
        // Agregar botón para eliminar
        const btnEliminar = document.createElement('button');
        btnEliminar.textContent = '×';
        btnEliminar.className = 'btn-eliminar';
        btnEliminar.onclick = function() {
            eliminarAmigo(index);
        };
        
        li.appendChild(btnEliminar);
        listaElemento.appendChild(li);
    });
}

/**
 * Función para eliminar un amigo de la lista
 */
function eliminarAmigo(index) {
    listaAmigos.splice(index, 1);
    actualizarListaAmigos();
}

/**
 * Función para sortear un amigo al azar
 */
function sortearAmigo() {
    // Validar que haya al menos 2 amigos en la lista
    if (listaAmigos.length < 2) {
        alert('Necesitas al menos 2 amigos para realizar el sorteo');
        return;
    }
    
    // Limpiar resultados anteriores
    const resultadoElemento = document.getElementById('resultado');
    resultadoElemento.innerHTML = '';
    
    // Crear una copia de la lista para no modificar la original
    const amigosDisponibles = [...listaAmigos];
    const resultados = [];
    
    // Asignar a cada persona un amigo secreto
    listaAmigos.forEach(persona => {
        // Filtrar para que no se asigne a sí mismo
        const posiblesAmigos = amigosDisponibles.filter(amigo => amigo !== persona);
        
        // Si no hay posibles amigos, usar cualquiera excepto la persona actual
        let indiceAleatorio;
        if (posiblesAmigos.length > 0) {
            indiceAleatorio = Math.floor(Math.random() * posiblesAmigos.length);
            const amigoSecreto = posiblesAmigos[indiceAleatorio];
            
            // Eliminar el amigo seleccionado de los disponibles
            const indiceEnDisponibles = amigosDisponibles.indexOf(amigoSecreto);
            if (indiceEnDisponibles !== -1) {
                amigosDisponibles.splice(indiceEnDisponibles, 1);
            }
            
            resultados.push({ persona, amigoSecreto });
        }
    });
    
    // Mostrar los resultados
    resultados.forEach(resultado => {
        const li = document.createElement('li');
        li.textContent = `${resultado.persona} → ${resultado.amigoSecreto}`;
        resultadoElemento.appendChild(li);
    });
}

// Agregar evento para permitir agregar amigos con Enter
document.getElementById('amigo').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        agregarAmigo();
    }
});