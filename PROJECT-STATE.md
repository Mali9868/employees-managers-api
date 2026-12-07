# מצב הפרויקט - מה קיים עכשיו

תרגיל לימודי: שרת Express לניהול מנהלים ועובדים. אין ממשק משתמש.

## קריאות שרת (כולן פעילות)
- GET /employee - כל העובדים
- GET /employee/name/:firstName/:lastName - לפי שם
- GET /employee/salary - לפי טווח משכורות (פרמטרים אופציונליים)
- GET /employee/manager - עובדים של מנהל (מ.ז מנהל ב body)
- POST /employee - הוספה
- PATCH /employee/:id - עדכון (שם, משפחה, טלפון, משכורת)
- DELETE /employee/:id - מחיקה

## Middlewares (כולם פעילים)
validId, managerExists, employeeOfManager, updateEmployeesCount

## נתונים
- שתי רשימות בזיכרון ב-data.js (managers, employees). אין מסד נתונים, והנתונים מתאפסים עם כל הפעלה.

## מסכי ניהול
- אין. הנתונים נערכים רק דרך קריאות השרת. זה תרגיל לימודי ללא ממשק.

## אינטגרציות, משתני סביבה, משימות מתוזמנות
- אין.

## בנוי ואינו בשימוש
- אין.
