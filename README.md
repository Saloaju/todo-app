# Tareas y Metas - Lista de Pendientes (To Do List)

Aplicación web responsive para llevar control de tareas y metas personales, construida con React y React Bootstrap.

## Tecnologías utilizadas

- React 18
- React Bootstrap 2
- Bootstrap 5
- CSS (archivos separados por componente)

## Estructura del proyecto

```
todo-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── NavBar.js
│   │   ├── GoalForm.js
│   │   ├── GoalList.js
│   │   └── GoalCard.js
│   ├── styles/
│   │   ├── App.css
│   │   ├── NavBar.css
│   │   ├── GoalForm.css
│   │   ├── GoalList.css
│   │   └── GoalCard.css
│   ├── App.js
│   └── index.js
├── package.json
└── README.md
```

## Requisitos previos

Antes de ejecutar el proyecto, asegúrate de tener instalado:

- [Node.js](https://nodejs.org) versión 16 o superior
- npm versión 7 o superior

Para verificar que los tienes instalados, abre una terminal y ejecuta:

```bash
node -v
npm -v
```

Si ambos comandos muestran un número de versión, estás listo para continuar.

## Instrucciones para ejecutar el proyecto

### 1. Clonar el repositorio

```bash
git clone https://github.com/TU_USUARIO/todo-app.git
```

### 2. Entrar a la carpeta del proyecto

```bash
cd todo-app
```

### 3. Instalar las dependencias

```bash
npm install
```

### 4. Iniciar la aplicación

```bash
npm start
```

La aplicación se abrirá automáticamente en tu navegador en la dirección:
**http://localhost:3000**

## Funcionalidades

- Agregar metas con nombre, descripción y fecha límite
- Eliminar metas con el botón "Remover"
- Diseño responsive: se adapta a pantallas de escritorio y móvil
- En escritorio: formulario a la izquierda, lista de metas a la derecha
- En móvil: menú hamburguesa y botón para agregar metas mediante ventana emergente

## Capturas de pantalla

### Vista de escritorio
El formulario aparece a la izquierda y la lista de metas a la derecha con scroll.

### Vista móvil
Se muestra la lista de metas y un botón "ADD GOAL" en la barra de navegación que abre un formulario emergente.




