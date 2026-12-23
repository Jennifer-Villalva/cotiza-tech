# COTIZA TECH

## 1. Descripción del proyecto

COTIZA TECH es una aplicación web desarrollada para facilitar la elaboración de cotizaciones de servicios tecnológicos, impresión y diseño digital. Permite seleccionar servicios, establecer cantidades, calcular subtotales, aplicar descuentos, configurar impuestos y obtener el valor total de una cotización.

El proyecto fue desarrollado como parte del Trabajo Formativo 2 de la asignatura **Desarrollo de Software**.

## 2. Objetivo

Desarrollar una aplicación web interactiva que permita gestionar cotizaciones de manera sencilla, dinámica y organizada, aplicando tecnologías frontend.

## 3. Tecnologías utilizadas

- **Vite:** herramienta para crear y ejecutar el entorno de desarrollo frontend.
- **JavaScript:** lenguaje utilizado para implementar la lógica de la aplicación.
- **Bootstrap 5:** biblioteca CSS utilizada para diseñar la interfaz.
- **HTML5:** estructura de la aplicación.
- **CSS3:** personalización de estilos.
- **LocalStorage:** almacenamiento de información en el navegador.

## 4. Funcionalidades

- Visualización de un catálogo de servicios.
- Búsqueda y filtrado por categorías.
- Agregar y eliminar servicios.
- Modificar cantidades.
- Cálculo automático de subtotales y totales.
- Aplicación de descuentos según la cantidad de unidades.
- Recargo por servicio urgente.
- Configuración del impuesto.
- Guardado de cotizaciones en el navegador.
- Comparación de escenarios guardados.
- Copia e impresión de la cotización.

## 5. Instalación y ejecución

Para ejecutar el proyecto localmente:

1. Clonar el repositorio.
2. Abrir la carpeta del proyecto en Visual Studio Code.
3. Instalar las dependencias:

```bash
npm install
```

4. Ejecutar el servidor de desarrollo:

```bash
npm run dev
```

5. Abrir en el navegador la dirección local que proporciona Vite.

## 6. Diseño adaptable y accesibilidad

Se aplicaron las siguientes prácticas:

- Uso de componentes y clases responsivas de Bootstrap.
- Organización de contenidos con una estructura visual clara.
- Contraste entre textos y fondos para facilitar la lectura.
- Etiquetas descriptivas en campos y controles.
- Adaptación de la interfaz a diferentes tamaños de pantalla.

## 7. Comparación técnica de tecnologías

### 7.1 Vite frente a otras herramientas de desarrollo

Vite es una herramienta de desarrollo frontend que permite ejecutar el proyecto, gestionar módulos y actualizar los cambios rápidamente mediante Hot Module Replacement (HMR).

A diferencia de Bootstrap, Vite no es una biblioteca de estilos. Su función principal es facilitar el desarrollo y la compilación de la aplicación.

### 7.2 Comparación de herramientas y alternativas de estilos

| Tecnología | Características | Ventajas | Limitaciones |
|---|---|---|---|
| Vite | Herramienta de desarrollo frontend. | Inicio rápido y actualización de cambios mediante HMR. | Requiere configuración y dependencias del proyecto. |
| Bootstrap | Biblioteca CSS con componentes y clases prediseñadas. | Facilita la creación de interfaces responsivas. | Puede generar diseños similares a otros sitios si no se personaliza. |
| CSS personalizado | Lenguaje para definir los estilos de una página web. | Permite controlar completamente la apariencia. | Requiere escribir y mantener más reglas de estilo. |
| Tailwind CSS | Framework CSS basado en clases de utilidad. | Permite construir diseños personalizados directamente en el HTML. | Requiere familiarizarse con sus clases y configuración. |

### 7.3 Justificación de las tecnologías seleccionadas

Para desarrollar COTIZA TECH se seleccionó Vite como herramienta de desarrollo y Bootstrap 5 como biblioteca de estilos.

Vite facilita la ejecución del proyecto y permite visualizar rápidamente los cambios realizados. Bootstrap proporciona componentes y clases responsivas que ayudan a construir una interfaz organizada y adaptable.

Además, se utiliza CSS personalizado para modificar colores, espacios, tarjetas y otros elementos visuales de acuerdo con la identidad de COTIZA TECH.

Esta combinación permite desarrollar una aplicación funcional, mantener una estructura organizada y mejorar la experiencia del usuario.

## 8. Limitaciones de una aplicación frontend

Las reglas de negocio y los precios se procesan en el navegador. Por esta razón, los datos pueden ser modificados por el usuario y no existe una validación segura desde un servidor.

LocalStorage permite conservar información en el mismo navegador, pero no ofrece sincronización entre dispositivos ni respaldo centralizado.

Para un sistema comercial real sería recomendable incorporar un backend, una base de datos y validaciones del lado del servidor.

## 9. Conclusión

El desarrollo de COTIZA TECH permitió aplicar conocimientos de programación y desarrollo web mediante HTML, CSS, JavaScript, Bootstrap y Vite.

La aplicación facilita la selección de servicios, la elaboración de cotizaciones, el cálculo automático de valores y la comparación de diferentes propuestas.

También permitió comprender la importancia del diseño adaptable, la accesibilidad, la persistencia de datos y las limitaciones de las aplicaciones que funcionan únicamente en el frontend.

## 10. Autoría

**Proyecto:** COTIZA TECH  
**Asignatura:** Desarrollo de Software  
**Trabajo:** Formativo 2  
**Tecnologías:** Vite, JavaScript, Bootstrap, HTML y CSS.
