// Student Management System - Task 3

class Student {
    #grade1;
    #grade2;
    #grade3;
    #attendance;

    constructor(name, grade1, grade2, grade3, attendance) {
        if (!name || !name.trim()) {
            throw new Error("من فضلك أدخل اسم الطالب");
        }

        this.name = name.trim();
        this.grade1 = grade1;
        this.grade2 = grade2;
        this.grade3 = grade3;
        this.attendance = attendance;
    }

    set grade1(value) {
        this.#grade1 = this.validate(value, "المادة الأولى");
    }

    set grade2(value) {
        this.#grade2 = this.validate(value, "المادة الثانية");
    }

    set grade3(value) {
        this.#grade3 = this.validate(value, "المادة الثالثة");
    }

    set attendance(value) {
        this.#attendance = this.validate(value, "نسبة الحضور");
    }

    validate(value, field) {
        if (value === "" || value === null || value === undefined) {
            throw new Error(`حقل ${field} مطلوب`);
        }

        const number = Number(value);

        if (!Number.isFinite(number) || number < 0 || number > 100) {
            throw new Error(`${field} يجب أن تكون بين 0 و100`);
        }

        return number;
    }

    get average() {
        return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
    }

    get attendance
