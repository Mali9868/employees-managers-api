import { managers, employees } from './data.js'

// 1. בדיקת תקינות מ.ז (מגיע ב body)
// מ.ז תקין = 9 ספרות
export const validId = (req, res, next) => {
    const { id } = req.body
    if (!id || id.length !== 9 || isNaN(id)) {
        return res.send({ error: 'invalid id!' })
    }
    next()
}

// 2. בדיקה שהמנהל קיים לפי מ.ז (מגיע ב body)
// אם נמצא - שומרים את קוד המנהל באובייקט הבקשה
export const managerExists = (req, res, next) => {
    const { managerId } = req.body
    const manager = managers.find(x => x.id === managerId)
    if (!manager) {
        return res.send({ error: 'manager not found!' })
    }
    req.managerCode = manager.code
    next()
}

// 3. בדיקה שהעובד קיים ושייך למנהל
// מ.ז עובד מגיע ב params, קוד המנהל נשמר קודם ב req
export const employeeOfManager = (req, res, next) => {
    const { id } = req.params
    const index = employees.findIndex(x => x.id === id)
    if (index === -1) {
        return res.send({ error: 'employee not found!' })
    }
    if (employees[index].managerCode !== req.managerCode) {
        return res.send({ error: 'not your employee!' })
    }
    req.employeeIndex = index
    next()
}

// 4. עדכון כמות העובדים של המנהל
// הוספה (post) מעלה ב 1, מחיקה (delete) מורידה ב 1
export const updateEmployeesCount = (req, res, next) => {
    const manager = managers.find(x => x.code === req.managerCode)
    if (req.method === 'POST') {
        manager.employeesCount++
    }
    if (req.method === 'DELETE') {
        manager.employeesCount--
    }
    next()
}
