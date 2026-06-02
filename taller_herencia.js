/*Ejercicio 1 — Sistema de empleados
Van a modelar el sistema de empleados de una empresa de tecnologia. La empresa tiene empleados
regulares y empleados que lideran equipos. Ambos comparten caracteristicas comunes, pero los lideres tienen
responsabilidades adicionales.
1.1 Clase base: Empleado
Creen la clase Empleado con lo siguiente:
• El constructor recibe nombre, cargo y salario.
• Una propiedad activo que siempre inicia en true — no se recibe como argumento.
• Un metodo presentarse() que retorna una oracion con nombre y cargo.
• Un metodo calcularSalarioAnual() que retorna el salario mensual multiplicado por 12.
• Un metodo desactivar() que cambia activo a false y retorna un mensaje confirmando.
• Un metodo info() que retorna nombre, cargo, salario mensual y si esta activo o no.*/

function Empleado(nombre, cargo, salario) {
    this.nombre = nombre;
    this.cargo = cargo;
    this.salario = salario;
    this.activo = true;
    this.presentarse = function() {
        return "Hola, soy " + this.nombre + " y mi cargo es " + this.cargo + ".";
    };
    this.calcularSalarioAnual = function() {
        return this.salario * 12;
    };
    this.desactivar = function() {
        this.activo = false;
        return "Empleado desactivado.";
    };
    this.info = function() {
        return "Nombre: " + this.nombre + ", Cargo: " + this.cargo + ", Salario: " + this.salario + ", Activo: " + this.activo;
    };
}


/*1.2 Clase extendida: Lider
Creen la clase Lider que hereda de Empleado:
• Recibe nombre, salario y equipo — un array con los nombres de las personas a cargo. El cargo queda
fijo como "Lider de equipo" — no se recibe como argumento.
• Un metodo presentarEquipo() que retorna los nombres del equipo en una sola oracion.
• Un metodo agregarMiembro(nombre) que agrega un nombre al array del equipo y retorna un mensaje
confirmando.
• Sobreescribe info() para incluir ademas el numero de personas en el equipo.*/

function Lider(nombre, salario, equipo) {
    Empleado.call(this, nombre, "Lider de equipo", salario);
    this.equipo = equipo;
    this.presentarEquipo = function() {
        return "Mi equipo está formado por: " + this.equipo.join(", ") + ".";
    };
    this.agregarMiembro = function(nombre) {
        this.equipo.push(nombre);
        return "Miembro " + nombre + " agregado al equipo.";
    };
    this.info = function() {
        return "Nombre: " + this.nombre + ", Cargo: " + this.cargo + ", Salario: " + this.salario + ", Activo: " + this.activo + ", Equipo: " + this.equipo.length;
    };
}

// Prueba de las clases
let empleado1 = new Empleado("Juan", "Desarrollador", 3000);
console.log(empleado1.presentarse());
console.log(empleado1.calcularSalarioAnual());
console.log(empleado1.info());
console.log(empleado1.desactivar());
console.log(empleado1.info());

let lider1 = new Lider("María", 5000, ["Pedro", "Ana"]);
console.log(lider1.presentarse());
console.log(lider1.calcularSalarioAnual());
console.log(lider1.presentarEquipo());
console.log(lider1.agregarMiembro("Carlos"));
console.log(lider1.info()); 

/*1.3 Escenario completo
Con las clases definidas, construyan este escenario en el mismo archivo:
1. Creen cuatro empleados regulares y dos lideres.
2. Calculen el costo total mensual de nomina sumando el salario de todos.
3. Impriman el costo anual total.
4. Desactiven un empleado e impriman su info() para verificar.
5. Impriman info() y presentarEquipo() de cada lider.*/

let empleado1 = new Empleado("Laura", "Diseñadora", 2800);
let empleado2 = new Empleado("Carlos", "Tester", 2500);
let empleado3 = new Empleado("Ana", "Diseñadora", 2900);
let empleado4 = new Empleado("Sofia", "Analista", 3200);
let lider1 = new Lider("María", 5000, ["Laura", "Carlos"]);
let lider2 = new Lider("Pedro", 4500, ["Laura", "Carlos"]);
let nominaMensual = empleado1.salario + empleado2.salario + empleado3.salario + empleado4.salario + lider1.salario + lider2.salario;
console.log("Costo mensual de nomina: " + nominaMensual);
console.log("Costo anual de nomina: " + (nominaMensual * 12));
console.log(empleado2.info());
console.log(lider1.info());
console.log(lider1.presentarEquipo());
console.log(lider2.info());
console.log(lider2.presentarEquipo());


/*Ejercicio 2 — Biblioteca de contenido
Van a modelar el catalogo de contenido de una plataforma de streaming. La plataforma tiene peliculas y series
— ambas son contenido, pero cada tipo tiene informacion y comportamiento propios.*/

/*2.1 Clase base: Contenido
Creen la clase Contenido con lo siguiente:
• El constructor recibe titulo, genero y anio.
• Una propiedad disponible que inicia siempre en true.
• Un metodo ficha() que retorna titulo, genero y anio en una sola cadena.
• Un metodo retirar() que cambia disponible a false y retorna un mensaje.
• Un metodo estado() que retorna si el contenido esta disponible o retirado.*/

function Contenido(titulo, genero, anio) {
    this.titulo = titulo;
    this.genero = genero;
    this.anio = anio;
    this.disponible = true;
    this.ficha = function() {
        return "Título: " + this.titulo + ", Género: " + this.genero + ", Año: " + this.anio;
    };
    this.retirar = function() {
        this.disponible = false;
        return "Contenido retirado.";
    };
    this.estado = function() {
        return this.disponible ? "Disponible" : "Retirado";
    };
}


/*2.2 Clases extendidas: Pelicula y Serie
Pelicula
• Recibe titulo, genero, anio y duracion en minutos.
• Un metodo duracionFormateada() que retorna la duracion en horas y minutos. Ejemplo: 94 minutos
devuelve '1h 34min'.
• Sobreescribe ficha() para incluir la duracion formateada.
Serie
• Recibe titulo, genero, anio y temporadas.
• Una propiedad episodiosPorTemporada que inicia en 0.
• Un metodo registrarEpisodios(cantidad) que asigna cuantos episodios tiene cada temporada.
• Un metodo totalEpisodios() que retorna temporadas multiplicado por episodios por temporada.
• Sobreescribe ficha() para incluir numero de temporadas y total de episodios.*/

function Pelicula(titulo, genero, anio, duracion) {
    Contenido.call(this, titulo, genero, anio);
    this.duracion = duracion;
    this.duracionFormateada = function() {
        let horas = Math.floor(this.duracion / 60);
        let minutos = this.duracion % 60;
        return horas + "h " + minutos + "min";
    };
    this.ficha = function() {
        return Contenido.prototype.ficha.call(this) + ", Duración: " + this.duracionFormateada();
    };
}

function Serie(titulo, genero, anio, temporadas) {
    Contenido.call(this, titulo, genero, anio);
    this.temporadas = temporadas;
    this.episodiosPorTemporada = 0;
    this.registrarEpisodios = function(cantidad) {
        this.episodiosPorTemporada = cantidad;
    };
    this.totalEpisodios = function() {
        return this.temporadas * this.episodiosPorTemporada;
    };
    this.ficha = function() {
        return Contenido.prototype.ficha.call(this) + ", Temporadas: " + this.temporadas + ", Episodios totales: " + this.totalEpisodios();
    };
}

// Prueba de las clases
let pelicula1 = new Pelicula("Inception", "Ciencia ficción", 2010, 148);
console.log(pelicula1.ficha());
pelicula1.retirar();
console.log(pelicula1.estado());
let serie1 = new Serie("Stranger Things", "Suspenso", 2016, 4);
serie1.registrarEpisodios(8);
console.log(serie1.ficha());
serie1.retirar();
console.log(serie1.estado());


/*2.3 Catalogo completo
Con las tres clases definidas, construyan este escenario: 1. Creen al menos tres peliculas y tres series.
2. Guarden todo en un array llamado catalogo.
3. Recorran el catalogo con un for e impriman la ficha() de cada elemento.
4. Retiren dos contenidos e impriman su estado() para verificar.
5. Cuenten cuantos elementos siguen disponibles e impriman el resultado.*/

let pelicula2 = new Pelicula("The Matrix", "Acción", 1999, 136);
let pelicula3 = new Pelicula("Interstellar", "Ciencia ficción", 2014, 169);
let serie2 = new Serie("The Crown", "Drama", 2016, 4);
let serie3 = new Serie("Stranger Things", "Suspenso", 2016, 4);

let catalogo = [pelicula1, pelicula2, pelicula3, serie1, serie2, serie3];

for (let i = 0; i < catalogo.length; i++) {
    console.log(catalogo[i].ficha());
}

pelicula2.retirar();
serie2.retirar();

for (let i = 0; i < catalogo.length; i++) {
    console.log(catalogo[i].estado());
}

let disponibles = 0;
for (let i = 0; i < catalogo.length; i++) {
    if (catalogo[i].disponible) {
        disponibles++;
    }
}
console.log("Elementos disponibles: " + disponibles);


