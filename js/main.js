// ==========================================
// Student Results Management System
// Task 3 - JavaScript
// ==========================================

// Student Class (OOP)
class Student {
    #grades;
    #attendance;

    constructor(name, grade1, grade2, grade3, attendance) {

        if (!name || !name.trim()) {
            throw new Error("من فضلك أدخل اسم الطالب");
        }

        // Validate empty fields
        const inputs = [
            grade1,
            grade2,
            grade3,
            attendance
        ];

        if (inputs.some(value =>
            value === null ||
            value === undefined ||
            String(value).trim() === ""
        )) {
            throw new Error("من فضلك أكمل جميع الخانات");
        }

        this.name = name.trim();

        this.#grades = [
            Number(grade1),
            Number(grade2),
            Number(grade3)
        ];

        this.#attendance = Number(attendance);

        const values = [...this.#grades, this.#attendance];

        if (values.some(value =>
            !Number.isFinite(value) ||
            value < 0 ||
            value > 100
        )) {
            throw new Error(
                "يجب أن تكون الدرجات والحضور بين 0 و100"
            );
        }
    }

    // Calculate average using reduce
    get average() {
        const total = this.#grades.reduce(
            (sum, grade) => sum + grade, 0
        );

        return total / this.#grades.length;
    }

    get attendance() {
        return this.#attendance;
    }

    // Calculate letter grade
    get letterGrade() {
        const avg = this.average;

        if (avg >= 90) return "A";
        else if (avg >= 80) return "B";
        else if (avg >= 70) return "C";
        else if (avg >= 60) return "D";
        else if (avg >= 50) return "E";
        else return "F";
    }

    // Determine pass or fail
    get result() {
        return this.average >= 50 &&
            this.#attendance >= 75
            ? "ناجح"
            : "راسب";
    }
}

// ==========================================
// DOM Elements
// ==========================================

const form = document.getElementById("studentForm");

const nameInput = document.getElementById("studentName");
const grade1Input = document.getElementById("grade1");
const grade2Input = document.getElementById("grade2");
const grade3Input = document.getElementById("grade3");
const attendanceInput = document.getElementById("attendance");

const studentsList = document.getElementById("studentsList");
const studentCount = document.getElementById("studentCount");

const committeeBtn = document.getElementById("committeeBtn");
const reportBox = document.getElementById("reportBox");

const errorBox = document.getElementById("errorBox");
const successBox = document.getElementById("successBox");

// Students Array
const students = [];

// ==========================================
// Display Messages
// ==========================================

function showError(message) {
    errorBox.textContent = message;
    errorBox.classList.remove("d-none");
    successBox.classList.add("d-none");
}

function showSuccess(message) {
    successBox.textContent = message;
    successBox.classList.remove("d-none");
    errorBox.classList.add("d-none");
}

// ==========================================
// Render Students
// ==========================================

function renderStudents() {

    studentsList.innerHTML = "";

    if (students.length === 0) {
        studentsList.textContent =
            "لم تتم إضافة أي طالب حتى الآن.";
    }

    students.forEach((student, index) => {

        const card = document.createElement("div");

        card.className = "alert alert-light border mb-3";

        const title = document.createElement("h5");
        title.textContent = `${index + 1}. ${student.name}`;

        const details = document.createElement("p");

        details.className = "mb-0";

        details.textContent =
            `المتوسط: ${student.average.toFixed(2)} | ` +
            `التقدير: ${student.letterGrade} | ` +
            `الحضور: ${student.attendance}% | ` +
            `النتيجة: ${student.result}`;

        card.appendChild(title);
        card.appendChild(details);

        studentsList.appendChild(card);
    });

    studentCount.textContent =
        `عدد الطلاب: ${students.length}`;
}

// ==========================================
// Add Student
// ==========================================

form.addEventListener("submit", function(event) {

    event.preventDefault();

    errorBox.classList.add("d-none");
    successBox.classList.add("d-none");

    try {

        const student = new Student(
            nameInput.value,
            grade1Input.value,
            grade2Input.value,
            grade3Input.value,
            attendanceInput.value
        );

        students.push(student);

        renderStudents();

        form.reset();

        showSuccess("تمت إضافة الطالب بنجاح");

    } catch (error) {

        showError(error.message);

    }

});

// ==========================================
// Mercy Committee
// Filter + Map + Reduce
// ==========================================

committeeBtn.addEventListener("click", function() {

    const eligibleStudents = students.filter(student =>
        student.average >= 40 &&
        student.average < 50
    );

    reportBox.innerHTML = "";

    if (eligibleStudents.length === 0) {

        reportBox.textContent =
            "لا يوجد طلاب مستحقون للجنة الرأفة.";

        return;
    }

    const updatedStudents = eligibleStudents.map(student => ({
        name: student.name,
        oldAverage: student.average,
        newAverage: Math.min(student.average + 5, 100)
    }));

    const total = updatedStudents.reduce(
        (sum, student) => sum + student.newAverage,
        0
    );

    const generalAverage =
        total / updatedStudents.length;

    const title = document.createElement("h5");
    title.textContent = "تقرير لجنة الرأفة";

    const list = document.createElement("ul");

    updatedStudents.forEach(student => {

        const item = document.createElement("li");

        item.textContent =
            `${student.name}: المتوسط قبل الرأفة ` +
            `${student.oldAverage.toFixed(2)} - بعد الرأفة ` +
            `${student.newAverage.toFixed(2)}`;

        list.appendChild(item);

    });

    const summary = document.createElement("p");

    summary.textContent =
        `عدد الطلاب المستحقين: ${updatedStudents.length} | ` +
        `المتوسط العام بعد الرأفة: ${generalAverage.toFixed(2)}`;

    reportBox.appendChild(title);
    reportBox.appendChild(list);
    reportBox.appendChild(summary);

});
