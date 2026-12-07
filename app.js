import express from 'express'
import { employees } from './data.js'
import {
    validId,
    managerExists,
    employeeOfManager,
    updateEmployeesCount
} from './middlewares.js'

const app = express()

// JS המרה של גוף הבקשה מ JSON לאובייקט
app.use(express.json())

// 1. שליפת כל העובדים
app.get('/employee', (req, res) => {
    res.json(employees)
})

// 2. שליפת עובד לפי שם פרטי ושם משפחה (params)
app.get('/employee/name/:firstName/:lastName', (req, res) => {
    const { firstName, lastName } = req.params
    const employee = employees.find(
        x => x.firstName === firstName && x.lastName === lastName
    )
    if (!employee) {
        return res.send({ error: 'employee not found!' })
    }
    res.json(employee)
})

// 3. שליפת עובדים לפי טווח משכורות (query - אפשר גם חלק מהפרמטרים)
app.get('/employee/salary', (req, res) => {
    const { minSalary, maxSalary } = req.query
    const result = employees.filter(
        x =>
            (!minSalary || x.salary >= minSalary) &&
            (!maxSalary || x.salary <= maxSalary)
    )
    res.json(result)
})

// 4. שליפת עובדים לפי מ.ז של מנהל (מגיע ב body)
app.get('/employee/manager', managerExists, (req, res) => {
    const result = employees.filter(x => x.managerCode === req.managerCode)
    res.json(result)
})

// 5. הוספת עובד
app.post(
    '/employee',
    validId,
    managerExists,
    updateEmployeesCount,
    (req, res) => {
        const { id, firstName, lastName, phone, salary } = req.body
        const code = employees[employees.length - 1].code + 1
        employees.push({
            code: code,
            id: id,
            firstName: firstName,
            lastName: lastName,
            phone: phone,
            salary: salary,
            managerCode: req.managerCode
        })
        res.json({ message: `adding employee ${firstName} successfully!` })
    }
)

// 6. עדכון עובד - רק שם פרטי, שם משפחה, טלפון ומשכורת
app.patch('/employee/:id', managerExists, employeeOfManager, (req, res) => {
    const { firstName, lastName, phone, salary } = req.body
    const employee = employees[req.employeeIndex]

    employees[req.employeeIndex] = {
        code: employee.code,
        id: employee.id,
        managerCode: employee.managerCode,
        firstName: firstName ?? employee.firstName,
        lastName: lastName ?? employee.lastName,
        phone: phone ?? employee.phone,
        salary: salary ?? employee.salary
    }
    res.json({ message: 'update employee successfully!' })
})

// 7. מחיקת עובד
app.delete(
    '/employee/:id',
    managerExists,
    employeeOfManager,
    updateEmployeesCount,
    (req, res) => {
        const employee = employees[req.employeeIndex]
        employees.splice(req.employeeIndex, 1)
        res.json({ message: `employee ${employee.firstName} was deleted successfully!` })
    }
)

// הרצת שרת - תמיד בסוף הקובץ
const port = 4000
app.listen(port, () => {
    console.log(`application is running on http://localhost:${port}`)
})
