# Separación en Archivos, JS Moderno y Librerías Externas 

Proyecto de práctica para organizar una aplicación web en módulos JavaScript y usar librerías externas. El ejemplo presenta un catálogo de héroes donde puedes marcar favoritos y descubrir tráileres según tu selección.

## Qué se practica

- Separar datos, almacenamiento y funciones en archivos independientes.
- Exportar e importar funciones y datos con módulos ES (`export` e `import`).
- Guardar y recuperar favoritos con `localStorage`.
- Integrar SweetAlert2 y el componente Lite YouTube desde CDN.

## Estructura

| Archivo | Responsabilidad |
| --- | --- |
| `js/main.js` | Coordina la aplicación, renderiza los héroes y gestiona favoritos. |
| `js/personajes.js` | Contiene los datos de los personajes. |
| `js/funciones.js` | Define funciones reutilizables para tarjetas, favoritos y tráileres. |
| `js/almacenamiento.js` | Encapsula la lectura y escritura en `localStorage`. |

Abre `index.html` en un servidor local para ejecutar la aplicación.
