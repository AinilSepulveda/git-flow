
# CV Web – Ainil Sepúlveda

## Descripción
Este proyecto corresponde a un currículum vitae desarrollado como sitio web,
utilizando HTML5, CSS, Bootstrap, JavaScript y jQuery. El objetivo es representar
de forma clara, ordenada y escalable la información profesional, priorizando la
legibilidad y la experiencia de navegación.

## Objetivo del proyecto
El sitio fue diseñado no solo como un trabajo académico, sino como una base real
para un CV web profesional, que pueda ser mantenido y actualizado en el tiempo
conforme evolucione mi experiencia laboral.

## Estructura del proyecto
El proyecto se organiza de forma modular, separando cada sección principal del
CV en páginas HTML independientes y reutilizando componentes comunes.



/
├── index.html                  # Página de inicio (resumen profesional)
├── page/experience.html        # Experiencia laboral completa
├── page/education.html         # Formación académica
├── page/skills.html            # Habilidades técnicas
│
├── css/
│   └── style.css            # Estilos globales del sitio
│
├── js/
│   └── main.js             # Scripts generales (opcional)
│
├── assets/
│   └── img/                # Imágenes del sitio
│
└── components/
    ├── navbar.html         # Barra de navegación reutilizable
    └── footer.html         # Footer reutilizable


## Navegación
La navegación del sitio se realiza mediante enlaces entre páginas HTML,
permitiendo un acceso claro y directo a cada sección del currículum.  
La página de inicio funciona como un resumen visual, desde donde se puede
acceder a las secciones completas mediante tarjetas clickeables.

## Tecnologías utilizadas
- HTML5  
- CSS3  
- Bootstrap 5  
- JavaScript  
- jQuery  

No se utilizan frameworks de JavaScript ni backend, priorizando una
implementación simple, comprensible y acorde a los objetivos del proyecto.

## Cómo ejecutar el proyecto
El proyecto no requiere instalación ni dependencias adicionales.  
Para visualizarlo, basta con abrir el archivo `index.html` en un navegador web
moderno.

## Escalabilidad
La estructura del proyecto permite:
- Agregar nuevas secciones sin modificar la arquitectura base
- Reutilizar componentes comunes como el navbar y el footer
- Migrar fácilmente a un entorno con backend o frameworks en el futuro