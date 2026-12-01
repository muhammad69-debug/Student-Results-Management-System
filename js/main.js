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

    get attendanceRate() {
        return this.#attendance;
    }
}

// Students List
const studentsList = [];

// DOM Elements
const studentName = document.getElementById("studentName");
const grade1 = document.getElementById("grade1");
const grade2 = document.getElementById("grade2");
const grade3 = document.getElementById("grade3");
const attendance = document.getElementById("attendance");

const addStudentBtn = document.getElementById("addStudentBtn");
const mercyBtn = document.getElementById("mercyBtn");

const errorBox = document.getElementById("errorBox");
const studentsBox = document.getElementById("studentsBox");
const reportBox = document.getElementById("reportBox");

// Add Student
addStudentBtn.onclick = function () {
    try {
        errorBox.textContent = "";

        const student = new Student(
            studentName.value,
            grade1.value,
            grade2.value,
            grade3.value,
            attendance.value
        );

        studentsList.push(student);

        const studentItem = document.createElement("div");

        studentItem.className = "alert alert-success";
        studentItem.textContent =
            `اسم الطالب: ${student.name} - المتوسط: ${student.average.toFixed(2)}`;

        studentsBox.appendChild(studentItem);

        // Clear Inputs
        studentName.value = "";
        grade1.value = "";
        grade2.value = "";
        grade3.value = "";
        attendance.value = "";

    } catch (error) {
        errorBox.textContent = error.message;
    }
};

// Mercy Committee
mercyBtn.onclick = function () {
    errorBox.textContent = "";

    // Filter: Students with average between 40 and 49
    const strugglingStudents = studentsList.filter(student =>
        student.average >= 40 && student.average <= 49
    );

    // Map: Add 5 mercy marks
    const updatedStudents = strugglingStudents.map(student => ({
        name: student.name,
        newAverage: student.average + 5
    }));

    // Reduce: Calculate total averages
    const totalAverage = updatedStudents.reduce(
        (sum, student) => sum + student.newAverage,
        0
    );

    // Prevent division by zero
    const generalAverage = updatedStudents.length > 0
        ? totalAverage / updatedStudents.length
        : 0;

    // Display Final Report
    if (updatedStudents.length === 0) {
        reportBox.innerHTML = `
            <div class="alert alert-info">
                لا يوجد طلاب متعثرون يستحقون لجنة الرأفة.
            </div>
        `;
        return;
    }

    const studentsNames = updatedStudents.map(student => `
        <li>
            ${student.name} - المتوسط بعد الرأفة:
            ${student.newAverage.toFixed(2)}
        </li>
    `).join("");

    reportBox.innerHTML = `
        <div class="alert alert-primary">
            <h4>التقرير النهائي للجنة الرأفة</h4>
            <p>عدد الطلاب المتعثرين: ${updatedStudents.length}</p>
            <h5>أسماء الطلاب:</h5>
            <ul>${studentsNames}</ul>
            <h5>
                المتوسط العام بعد الرأفة:
                ${generalAverage.toFixed(2)}
            </h5>
        </div>
    `;
};
