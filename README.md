# 🎓 API REST – Estudiantes
**Raquel Esperanza Medrano**  
Proyecto: Node.js + Express.js – Gestión de Estudiantes

---

## 📋 Descripción

API REST desarrollada con **Node.js** y **Express.js** que permite gestionar un registro de estudiantes mediante operaciones CRUD completas. Los datos se almacenan en memoria (arreglo JavaScript).

---

## 🛠️ Tecnologías utilizadas

| Tecnología | Versión |
|---|---|
| Node.js | v18+ |
| Express.js | ^5.2.1 |
| Thunder Client | Para pruebas de endpoints |

---

## 📁 Estructura del proyecto

```
Node_js_npm_Express_js_TareasEstudiantes/
│
├── index.js          # Archivo principal — rutas y lógica de la API
├── package.json      # Configuración del proyecto y dependencias
├── package-lock.json # Versiones exactas de dependencias
└── .gitignore        # Archivos ignorados por Git
```

---

## 🚀 Instalación y ejecución

**1. Clonar o descargar el proyecto**
```bash
git clone <url-del-repositorio>
cd Node_js_npm_Express_js_TareasEstudiantes
```

**2. Instalar dependencias**
```bash
npm install
```

**3. Iniciar el servidor**
```bash
node index.js
```

**4. El servidor corre en:**
```
http://localhost:3000
```

---

## 📌 Endpoints disponibles

### Base URL: `http://localhost:3000`

| Método | Endpoint | Descripción |
|---|---|---|
| `GET` | `/` | Mensaje de bienvenida |
| `GET` | `/students` | Obtener todos los estudiantes |
| `GET` | `/students/:studentId` | Obtener un estudiante por ID |
| `POST` | `/students/create` | Crear un nuevo estudiante |
| `PATCH` | `/students/update/:studentId` | Actualizar correo de un estudiante |
| `DELETE` | `/students/delete/:studentId` | Eliminar un estudiante |

---

## 🔧 Ejemplos de uso en Thunder Client

### GET — Obtener todos los estudiantes
```
Método: GET
URL:    http://localhost:3000/students
Body:   No requerido
```
**Respuesta:**
```json
[
    {
        "id": 1,
        "firstName": "Juan",
        "lastName": "Perez",
        "edad": 20,
        "email": "juan.perez@email.com",
        "address": { "country": "El Salvador", "city": "San Salvador" },
        "isActive": true,
        "courses": ["Matematicas", "Programacion", "Base de Datos"]
    }
]
```

---

### GET — Obtener estudiante por ID
```
Método: GET
URL:    http://localhost:3000/students/1
Body:   No requerido
```
**Respuesta exitosa (200):**
```json
{
    "id": 1,
    "firstName": "Juan",
    "lastName": "Perez",
    "email": "juan.perez@email.com"
}
```
**Respuesta si no existe (404):**
```json
{ "error": "Estudiante no encontrado" }
```

---

### POST — Crear nuevo estudiante
```
Método: POST
URL:    http://localhost:3000/students/create
Body:   JSON
```
```json
{
    "firstName": "Anibal",
    "lastName": "Prado",
    "edad": 18,
    "email": "anibal.prado@email.com",
    "address": {
        "country": "El Salvador",
        "city": "Chalatenango"
    },
    "isActive": true,
    "courses": [
        "Mantenimiento de Sistemas",
        "Diseño y Arquitectura de Software",
        "Redes"
    ]
}
```
**Respuesta exitosa (201):**
```json
{
    "message": "Estudiante creado exitosamente",
    "student": { ... }
}
```

---

### PATCH — Actualizar correo
```
Método: PATCH
URL:    http://localhost:3000/students/update/1
Body:   JSON
```
```json
{
    "new_email": "juan.nuevo@email.com"
}
```
**Respuesta exitosa (200):**
```json
{
    "message": "Correo actualizado exitosamente",
    "student": { ... }
}
```

---

### DELETE — Eliminar estudiante
```
Método: DELETE
URL:    http://localhost:3000/students/delete/1
Body:   No requerido
```
**Respuesta exitosa (200):**
```json
{
    "message": "Estudiante eliminado exitosamente",
    "student": { ... }
}
```

---

## 👩‍💻 Datos de prueba incluidos

| ID | Nombre | Ciudad | Cursos |
|---|---|---|---|
| 1 | Juan Perez | San Salvador | Matematicas, Programacion, Base de Datos |
| 2 | Ana Garcia | Santa Ana | Redes, Programacion, Base de Datos |
| 3 | Julio Aparicio | Sonsonate | Redes, Diseño y Arquitectura, Base de Datos |
| 4 | Maria Rodriguez | Morazan | Mantenimiento, Diseño y Arquitectura, Base de Datos |

---

## ⚠️ Notas importantes

- Los datos se almacenan **en memoria**, por lo que se reinician cada vez que se reinicia el servidor.
- No requiere base de datos externa para funcionar.
- Para desarrollo continuo se recomienda instalar **nodemon**:
```bash
npm install -g nodemon
nodemon index.js
```

---

## 📊 Códigos de respuesta HTTP

| Código | Significado |
|---|---|
| `200` | OK — Operación exitosa |
| `201` | Created — Estudiante creado |
| `404` | Not Found — Estudiante no encontrado |
| `500` | Internal Server Error — Error del servidor |

---

*Proyecto desarrollado en el Bootcamp: Transformación Digital para la Docencia Técnica*
