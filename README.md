# React Inicial 


## Descripción
Este proyecto consiste en la creación de un componente reutilizable en React que representa una tarjeta de presentación personal.
El objetivo es practicar la creación de componentes funcionales, el uso de JSX y el paso de props para personalizar contenido.

## Cómo usar
1. Clonar el repositorio:
   ```bash
   git clone https://github.com/BrunoBoccasile/diplofullstack_tarea_4.git
2. Instalar dependencias:
   ```bash
   npm install
3. Ejecutar el proyecto:
   ```bash
   npm run dev

## Funcionalidad

### Componente Tarjeta

#### El componente recibe las siguientes props:

- nombre
- profesion
- imagen (URL externa o importada desde assets)
- descripcion

#### El JSX del componente incluye:
- `<img>` con alt descriptivo
- `<h2>` para el nombre
- `<h3>` para la profesión
- `<p>` para la descripción

#### Uso en App.jsx

Se renderizan al menos 3 tarjetas reutilizando el mismo componente, cada una con datos diferentes.


## Fuentes

- Bibliografía: [W3Schools](https://www.w3schools.com/)
- Creditos de las imágenes: [ThisPersonDoesNotExist](https://thispersondoesnotexist.com/)

## Capturas de pantalla

<img src="./src/assets/images/captura1.png" alt="Captura1">


## Créditos
- Autor: Bruno Boccasile
- Curso: React JS
- Unidad: 4
