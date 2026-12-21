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

## 7. Limitaciones de una aplicación frontend

Las reglas de negocio y los precios se procesan en el navegador. Por esta razón, los datos pueden ser modificados por el usuario y no existe una validación segura desde un servidor.

LocalStorage permite conservar información en el mismo navegador, pero no ofrece sincronización entre dispositivos ni respaldo centralizado.

Para un sistema comercial real sería recomendable incorporar un backend, una base de datos y validaciones del lado del servidor.

## 8. Autoría

**Proyecto:** COTIZA TECH  
**Asignatura:** Desarrollo de Software  
**Trabajo:** Formativo 2
**Tecnologías:** Vite, JavaScript, Bootstrap, HTML y CSS.