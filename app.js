const yargs = require('yargs/yargs');
const { hideBin } = require('yargs/helpers');

yargs(hideBin(process.argv))
.command({
    command: 'crear',
    describe: 'Crea una nueva tarea',
    // El builder define las opciones (flags) que acepta el comando
    builder: {
        titulo: {
            describe: 'El título de la tarea',
            demandOption: true, // Hace que el parámetro sea obligatorio [5]
            type: 'string'     // Especifica que el valor debe ser un texto [5]
        }
    },
    // El handler es la función que procesa la lógica del comando [5]
    handler: (argv) => {
        // Implementamos el manejo de errores con try/catch [6, 7]
        try {
            // Lógica exitosa: se imprime el título recibido en argv [5]
            console.log(`Tarea "${argv.titulo}" creada exitosamente.`);
        } catch (error) {
            // Bloque catch para capturar errores inesperados de ejecución [6, 7]
            console.error('Ha ocurrido un error inesperado.');
        }
    }
})

// Finalizamos la configuración indicando a yargs que procese los argumentos [5]
.parse();