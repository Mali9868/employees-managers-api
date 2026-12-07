// שתי רשימות לוקאליות: מנהלים ועובדים
// export בלי default - כי יש בקובץ שני דברים לייצא

export const managers = [
    {
        code: 1,              // קוד מנהל
        id: '312456783',      // מ.ז
        firstName: 'רחל',
        lastName: 'כהן',
        employeesCount: 2     // כמות עובדים
    },
    {
        code: 2,
        id: '204188361',
        firstName: 'שרה',
        lastName: 'לוי',
        employeesCount: 1
    }
]

export const employees = [
    {
        code: 1,              // קוד עובד
        id: '327654109',      // מ.ז
        firstName: 'מרים',
        lastName: 'פרץ',
        phone: '050-1234567',
        salary: 8500,         // משכורת חודשית
        managerCode: 1        // קוד המנהל שלה
    },
    {
        code: 2,
        id: '039124755',
        firstName: 'דבורה',
        lastName: 'גולד',
        phone: '052-7654321',
        salary: 11200,
        managerCode: 1
    },
    {
        code: 3,
        id: '215473695',
        firstName: 'אסתר',
        lastName: 'מזרחי',
        phone: '054-1112233',
        salary: 9800,
        managerCode: 2
    }
]
