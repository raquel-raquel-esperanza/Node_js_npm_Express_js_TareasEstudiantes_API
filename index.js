const express = require('express')
const app = express()
app.use(express.json())

// ✅ Cambiado a let para poder reasignar en DELETE
let students = [
    {
        "id": 1,
        "firstName": "Juan",
        "lastName": "Perez",
        "edad": 20,
        "email": "juan.perez@email.com",
        "address": { "country": "El Salvador", "city": "San Salvador" },
        "isActive": true,
        "courses": ["Matematicas", "Programacion", "Base de Datos"]
    },
    {
        "id": 2,
        "firstName": "Ana",
        "lastName": "Garcia",
        "edad": 22,
        "email": "ana.garcia@email.com",
        "address": { "country": "El Salvador", "city": "Santa Ana" },
        "isActive": true,
        "courses": ["Redes", "Programacion", "Base de Datos"]
    },
    {
        "id": 3,
        "firstName": "Julio",
        "lastName": "Aparicio",
        "edad": 22,
        "email": "julio.aparicio@email.com",
        "address": { "country": "El Salvador", "city": "Sonsonate" },
        "isActive": true,
        "courses": ["Redes", "Diseño y Arquitectura de Software", "Base de Datos"]
    },
    {
        "id": 4,
        "firstName": "Maria",
        "lastName": "Rodriguez",
        "edad": 21,
        "email": "maria.rodriguez@email.com",
        "address": { "country": "El Salvador", "city": "Morazan" },
        "isActive": true,
        "courses": ["Mantenimiento de Sistemas", "Diseño y Arquitectura de Software", "Base de Datos"]
    }
]

app.listen(3000, () => {
    console.log("Servidor corriendo en http://localhost:3000/")
})

app.get('/', (req, res) => {
    res.send("Bienvenidos a mi API Estudiantes de Raquel Esperanza")
})

// GET todos
app.get('/students', (req, res) => {
    res.status(200).json(students)
})

// GET por ID
app.get('/students/:studentId', (req, res) => {
    const id = Number(req.params.studentId)
    const encontrar_student = students.find(student => student.id === id)
    if (!encontrar_student) {
        return res.status(404).json({ error: 'Estudiante no encontrado' })
    }
    res.status(200).json(encontrar_student)
})

// POST crear
app.post('/students/create', (req, res) => {
    // ✅ desestructuración corregida
    const { firstName, lastName, edad, email, address, isActive, courses } = req.body

    const newstudent = {
        id: students.length + 1,
        firstName,
        lastName,
        edad,
        email,
        address,
        isActive,
        courses
    }
    students.push(newstudent)
    res.status(201).json({
        message: 'Estudiante creado exitosamente',
        student: newstudent
    })
})

// PATCH actualizar email
app.patch('/students/update/:studentId', (req, res) => {
    const id = Number(req.params.studentId)
    const encontrar_student = students.find(student => student.id === id)
    if (!encontrar_student) {
        return res.status(404).json({ error: 'Estudiante no encontrado' })
    }
    const { new_email } = req.body
    // ✅ corregido de .correo a .email
    encontrar_student.email = new_email
    res.status(200).json({
        message: 'Correo actualizado exitosamente',
        student: encontrar_student
    })
})

// DELETE eliminar
app.delete('/students/delete/:studentId', (req, res) => {
    const id = Number(req.params.studentId)
    const encontrar_student = students.find(student => student.id === id)
    if (!encontrar_student) {
        return res.status(404).json({ error: 'Estudiante no encontrado' })
    }
    // ✅ funciona porque students ahora es let
    students = students.filter(student => student.id !== id)
    res.status(200).json({
        message: 'Estudiante eliminado exitosamente',
        student: encontrar_student
    })
})