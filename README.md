# Web con IA, Tienda de Blackie Books

Este proyecto es una página web de una tienda para la editorial Blackie Books (aunque ya cuenten con su propia página), de la cual, he partido del diseño de las pecs anteriores. Entonces, aquí el trabajo consistió en trasladarlo a código con ayuda de la IA y después revisarlo y corregirlo.

## Herramientas de IA utilizadas

Usé la IA de Figma para generar el primer código a partir de mi diseño, y Claude Code para hacer los ajustes sobre ese código. El resto del trabajo lo hice en Visual Studio Code.

## Prompts principales

El primer prompt se lo escribí a la IA de Figma. Le pedí que diseñara fielmente en HTML, CSS y JS el diseño que ya tenía hecho en Figma. 
- [Crea el codigo del html y del css, y de las interacciones en js. La tipografia usada es la Instrument Serif y la Inter, La pagina principal tiene un menu desplegable, debajo hay un carrousel con efecto marquesina que se va moviendo con ese texto. Despues, en la pagina de libros/tienda cuando se pasa por encima el hoover encima de un libro, sale un circulo naranja con el precio del libro que le sigue. Se puede abrir una ventana emergente al clickear en "bolsa" al cual se le puede añadir libros en el carrito. Despues, en la pagina detalle del libro se pueden seleccionar la cantidad de libros y añadir al carrito. Luego en la pagina de "mi cuenta" se pueden enviar datos a un formulario. En general, cuando se presiona un boton, o se escribe texto, este se vuelve naranja]

El segundo fue en Claude Code, donde probé por primera vez la opción de crear un proyecto. Le di mis instrucciones, enlacé el HTML, el CSS y el JS como código base para que trabajara encima y volví a pasarle las capturas de Figma como referencia visual. Resumiendo, le pedí que:

- Añadiera en la portada el texto que faltaba: "Blackie Books es la editorial independiente de Barcelona con nombre de perrita."
- Colocara el logotipo de la editorial en la esquina superior de la portada y en el resto de páginas, sin fondo, y que sustituyera los "Editorial" que aparecían en el encabezado.
- Cortara la línea horizontal de la cabecera al llegar al logo para que no pasara por debajo.
- Creara el footer, que no aparecía en el diseño generado, con la misma estética que el resto.
- Quitara los textos de ejemplo, como "Texto con efecto marquesina" y "Pasa el cursor para ver el precio".
- Cambiara el texto de la marquesina por los mensajes reales de la tienda y quitara el guion que había a la derecha.
- Arreglara los campos de "Mi cuenta", de forma que al seleccionarlos no salga un recuadro naranja y solo se vea la línea inferior en naranja.


## Partes generadas con IA

La estructura base del HTML, el CSS y el JS salió de la IA de Figma: la maquetación de las páginas (inicio, libros, ficha de libro, autores, mi cuenta y quiénes somos), la bolsa de compra, el buscador y el precio que sigue al cursor en el catálogo. Claude Code se encargó de los ajustes que describo arriba, y también de reordenar el código en secciones con comentarios.

## Cambios realizados manualmente

El código que salió de Figma era bastante lioso. No se distinguía bien una parte de otra y los recursos de las imágenes no existían, así que lo pasé a Visual Studio Code y corregí muchos errores a mano. Ordené la sintaxis para que se pudiera leer, creé la carpeta `img` y fui poniendo cada ruta con el nombre real de mis archivos.

También ajusté cosas de diseño que la IA no había resuelto bien, como el margen del logo en la cabecera, y creé el footer, que la IA se había dejado fuera. Al final configuré Git en la carpeta del proyecto para poder subirlo.

## Comparación con el proyecto manual

La primera diferencia, y la más ventajosa, es el tiempo. Hacerlo así reduce mucho el trabajo respecto a construirlo todo a mano.

A cambio, a mano hay más precisión. Al escribir el HTML y el CSS tú mismo puedes ir ajustando valores y tocando el programa, y eso te obliga a ejercitar la sintaxis hasta que la memorizas. Con la IA el proceso se vuelve más ameno, pero siento que pierde un poco la chispa de ponerse a programar.

Por eso creo que lo ideal es hacer algunos proyectos a mano. Es la forma de desarrollar criterio y de ver qué funciones son más eficientes que otras, algo que luego te sirve para revisar y corregir lo que genera la IA.