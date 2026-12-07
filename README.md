# Employees & Managers API

Practice exercise: a small Express server (Node.js) that manages managers and employees
using server calls and middlewares. Data is kept in local arrays (no database).

## Run

```
npm install
npm start
```

The server runs on http://localhost:4000

## Endpoints

| Method | Path | Description |
| --- | --- | --- |
| GET | `/employee` | all employees |
| GET | `/employee/name/:firstName/:lastName` | employee by first and last name |
| GET | `/employee/salary?minSalary=&maxSalary=` | employees by salary range (either parameter is optional) |
| GET | `/employee/manager` | employees of a manager (`managerId` in body) |
| POST | `/employee` | add an employee (`id`, `firstName`, `lastName`, `phone`, `salary`, `managerId` in body) |
| PATCH | `/employee/:id` | update first name, last name, phone, salary (`managerId` in body) |
| DELETE | `/employee/:id` | delete an employee (`managerId` in body) |

The manager's id number is sent in the request body, not in the URL.

## Middlewares

- `validId` - checks the id number (9 digits)
- `managerExists` - finds the manager by id number and saves the manager code on the request
- `employeeOfManager` - checks the employee exists and belongs to that manager
- `updateEmployeesCount` - adds 1 on POST, removes 1 on DELETE
