## Descripción

ChatApp es una aplicación web sencilla inspirada en aplicaciones de mensajería. Permite visualizar contactos y conversaciones, buscar chats y agregar nuevos contactos mediante un formulario.

El proyecto fue desarrollado utilizando React y React Router, aplicando estados y contexto para compartir información entre diferentes componentes y páginas.

## Funcionalidades

- Página de inicio.
- Visualización de conversaciones.
- Búsqueda de conversaciones mediante parámetros de URL.
- Selección de una conversación.
- Visualización de una conversación simulada.
- Visualización de contactos.
- Formulario para agregar nuevos contactos.
- Actualización de contactos y conversaciones mediante estado compartido.
- Diseño responsive.
- Navegación entre páginas mediante React Router.

## Tecnologías utilizadas

- React
- Vite
- React Router
- JavaScript
- HTML
- CSS
- Git / GitHub

## Conceptos utilizados

Durante el desarrollo se aplicaron diferentes conceptos :

- Componentes de React.
- `useState`.
- `useContext`.
- `createContext`.
- Formularios.
- React Router.
- Parámetros de búsqueda mediante `useSearchParams`.
- Renderizado de listas mediante `.map()`.
- Filtrado de información mediante `.filter()`.
- Diseño responsive mediante CSS.
- HTML semántico y aspectos básicos de accesibilidad.

## Estructura del proyecto

```text
src/
├── components/
│   └── Navbar.jsx
│
├── context/
│   └── ChatContext.jsx
│
├── pages/
│   ├── Home.jsx
│   ├── Chats.jsx
│   ├── Contacts.jsx
│   └── AddContact.jsx
│
├── App.jsx
├── index.css
└── main.jsx