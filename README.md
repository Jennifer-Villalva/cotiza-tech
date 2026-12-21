# COTIZA TECH
### Sistema web de cotización de servicios tecnológicos

## 1. Descripción del proyecto

COTIZA TECH es una aplicación web frontend desarrollada para facilitar la elaboración de cotizaciones de servicios tecnológicos. Permite seleccionar servicios, modificar cantidades, calcular precios automáticamente, guardar diferentes escenarios y comparar los valores de las cotizaciones.

El sistema está orientado a un negocio que ofrece servicios de soporte técnico, impresión y diseño digital.

## 2. Objetivo general

Desarrollar una aplicación web interactiva y adaptable que permita gestionar cotizaciones de servicios tecnológicos mediante tecnologías frontend, facilitando los cálculos y la comparación de diferentes propuestas económicas.

## 3. Tecnologías utilizadas

- **HTML5:** estructura principal de la aplicación.
- **CSS3:** personalización de estilos y presentación visual.
- **JavaScript:** programación de las funcionalidades y reglas de negocio.
- **Bootstrap 5:** diseño adaptable y componentes visuales.
- **Vite:** herramienta para configurar y ejecutar el entorno de desarrollo.
- **LocalStorage:** almacenamiento de cotizaciones y escenarios en el navegador.

## 4. Investigación técnica

### 4.1. Comparación entre Vite y Webpack

Vite y Webpack son herramientas utilizadas en el desarrollo frontend para preparar y gestionar los recursos de una aplicación web.

| Característica | Vite | Webpack |
|---|---|---|
| Inicio del servidor | Rápido | Depende de la configuración |
| Configuración inicial | Sencilla | Puede ser más compleja |
| Actualización de cambios | Actualización rápida durante el desarrollo | Depende de su configuración |
| Uso principal | Desarrollo frontend moderno | Empaquetado de recursos |
| Configuración | Requiere poca configuración inicial | Permite configuraciones detalladas |

**Justificación:** se seleccionó Vite porque facilita la creación del proyecto, permite visualizar rápidamente los cambios y proporciona un entorno de desarrollo sencillo.

### 4.2. Comparación entre Bootstrap, CSS personalizado y Tailwind CSS

| Característica | Bootstrap | CSS personalizado | Tailwind CSS |
|---|---|---|---|
| Estilos | Componentes prediseñados | Estilos creados manualmente | Clases de utilidad |
| Rapidez de desarrollo | Alta | Depende del diseño | Alta |
| Personalización | Alta | Muy alta | Alta |
| Diseño adaptable | Incluido | Se programa manualmente | Mediante clases responsivas |
| Curva de aprendizaje | Sencilla | Requiere conocimientos de CSS | Requiere conocer sus clases |

**Justificación:** se utilizó Bootstrap para construir una interfaz organizada y adaptable. También se incorporó CSS personalizado para establecer una identidad visual propia para COTIZA TECH.

## 5. Funcionalidades implementadas

La aplicación cuenta con las siguientes funcionalidades:

1. Catálogo de seis servicios tecnológicos.
2. Clasificación de servicios por categorías.
3. Búsqueda de servicios por nombre y descripción.
4. Agregar servicios a una cotización.
5. Modificar las cantidades de los servicios.
6. Eliminar servicios del carrito.
7. Cálculo automático del subtotal.
8. Aplicación de descuento del 10 % cuando se seleccionan tres o más unidades.
9. Aplicación de recargo del 10 % cuando se activa el servicio urgente.
10. Configuración del porcentaje de impuesto.
11. Cálculo automático del total.
12. Almacenamiento de la cotización actual mediante LocalStorage.
13. Creación y almacenamiento de varios escenarios.
14. Carga y eliminación de escenarios guardados.
15. Comparación de diferentes cotizaciones.
16. Copia del resumen de cotización.
17. Generación de un documento para imprimir o guardar como PDF.
18. Mensajes de confirmación y advertencia para el usuario.

## 6. Reglas de negocio

### Regla 1. Descuento por cantidad

Cuando el cliente agrega tres o más unidades de servicios, el sistema aplica automáticamente un descuento del 10 % sobre el subtotal.

### Regla 2. Servicio urgente

Cuando se activa la opción de servicio urgente, se aplica un recargo del 10 % sobre el valor después de descontar, si corresponde.

### 6.1. Fórmulas utilizadas

- **Subtotal:** suma de los precios de los servicios multiplicados por sus cantidades.
- **Descuento:** 10 % del subtotal cuando existen tres o más unidades.
- **Base imponible:** subtotal menos descuento.
- **Recargo urgente:** 10 % de la base imponible cuando se activa el servicio urgente.
- **Impuesto:** porcentaje configurado aplicado a la base imponible más el recargo.
- **Total:** base imponible + recargo + impuesto.

## 7. Persistencia de datos

La aplicación utiliza LocalStorage para almacenar información en el navegador.

Se guardan los siguientes datos:

- Servicios agregados a la cotización actual.
- Cantidades seleccionadas.
- Escenarios de cotización.
- Totales y configuraciones necesarias para recuperar cada escenario.

Esta alternativa permite conservar la información después de actualizar la página en el mismo navegador y dispositivo.

Sin embargo, los datos no se sincronizan automáticamente entre diferentes dispositivos.

## 8. Accesibilidad y diseño adaptable

Durante el desarrollo se consideraron las siguientes prácticas:

1. **Etiquetas en formularios:** los campos de entrada utilizan etiquetas para identificar su función.
2. **Accesibilidad de controles:** se incorporan atributos como `aria-label` y `aria-live` en elementos que requieren información accesible.
3. **Diseño adaptable:** se utilizan las clases responsivas de Bootstrap para organizar el catálogo y el carrito según el tamaño de pantalla.
4. **Contraste visual:** se emplean colores diferenciados para mejorar la lectura de los contenidos.
5. **Mensajes de estado:** se muestran alertas para comunicar operaciones realizadas y advertencias.

## 9. Limitaciones y riesgos del frontend

Al funcionar exclusivamente en el frontend, la aplicación presenta algunas limitaciones:

- Los precios y las reglas de negocio están definidos en JavaScript.
- Los cálculos se realizan en el navegador y no cuentan con validación desde un servidor.
- LocalStorage conserva la información solamente en el navegador utilizado.
- Los datos pueden perderse si se eliminan los datos del sitio.
- No existe autenticación de usuarios.
- No cuenta con una base de datos centralizada.
- No permite sincronizar cotizaciones entre diferentes dispositivos.

**Mejora futura:** incorporar un backend y una base de datos para administrar usuarios, servicios, precios y cotizaciones de manera centralizada.

## 10. Instalación y ejecución del proyecto

### Requisitos

- Node.js instalado.
- Visual Studio Code.
- Navegador web actualizado.

### Procedimiento

1. Descargar o clonar el repositorio del proyecto.
2. Abrir la carpeta `cotiza-tech` en Visual Studio Code.
3. Abrir una terminal dentro del proyecto.
4. Instalar las dependencias:

```bash
npm install
```

5. Iniciar el servidor de desarrollo:

```bash
npm run dev
```

6. Abrir en el navegador la dirección que muestra la terminal. Generalmente es:

```text
http://localhost:5173/
```

## 11. Estructura del proyecto

```text
cotiza-tech/
│
├── node_modules/
├── public/
├── src/
│   ├── assets/
│   ├── main.js
│   └── style.css
│
├── .gitignore
├── index.html
├── package-lock.json
├── package.json
└── README.md
```

## 12. Conclusión

El desarrollo de COTIZA TECH permitió aplicar conocimientos de programación y desarrollo web mediante HTML, CSS, JavaScript, Bootstrap y Vite.

La aplicación facilita la selección de servicios tecnológicos, la elaboración de cotizaciones, el cálculo automático de valores, el almacenamiento de escenarios y la comparación de diferentes propuestas.

Además, permitió comprender la importancia del diseño adaptable, la accesibilidad, la persistencia de datos y las limitaciones de las aplicaciones que funcionan únicamente en el frontend.

## 13. Autoría

**Proyecto:** COTIZA TECH  
**Asignatura:** Desarrollo de Software  
**Actividad:** Trabajo Formativo 2  
**Tipo de proyecto:** Aplicación web frontend  
**Año:** 2026