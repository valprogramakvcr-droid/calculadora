# Calculadora

Calculadora web con las operaciones básicas, hecha con HTML, CSS y JavaScript sin librerías.

🔗 **Demo:** https://valprogramakvcr-droid.github.io/calculadora/



## Funciones

- Suma, resta, multiplicación y división
- Números decimales (con validación para no repetir el punto)
- Botón **C** para limpiar y **⌫** para borrar el último dígito
- Manejo de división entre cero (muestra `Error`)
- Operaciones encadenadas (`2 + 3 + 4 = 9`)

## Tecnologías

- **HTML5:** estructura y atributos `data-*` para identificar cada botón
- **CSS3:** Grid para el teclado, Flexbox para centrar y diseño responsive
- **JavaScript:** manipulación del DOM, eventos y manejo de estado con variables

## Qué aprendí

- Separar la lógica (`calcular`) de la pantalla (`actualizarPantalla`)
- Guardar el estado de la app en variables y reflejarlo en el DOM
- Usar `dataset` para conectar botones con funciones sin repetir código

## Cómo ejecutarlo en local

1. Clona el repositorio:
   ```
   git clone https://github.com/TU-USUARIO/calculadora.git
   ```
2. Abre `index.html` en tu navegador.

No necesita instalar nada.
