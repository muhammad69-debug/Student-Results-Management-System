// ==========================================
// Student Results Management System
// Task 3 - JavaScript Final Project
// ==========================================

// 1. Student Class (OOP)
class Student {
    #grades;
    #attendance;

    constructor(name, grades, attendance) {
        if (!name || !name.trim()) {
            throw new Error("من فضلك أدخل اسم الطالب");
        }

        this.name = name.trim();

        this.#grades = grades.map((grade, index) => {
            if (grade === "" || !Number.isFinite(Number(grade))) {
                throw new Error(`أدخل درجة صحيحة للمادة ${index + 1}`);
            }

            const value = Number(grade);

            if (value < 0 || value > 100) {
                throw new Error("الدرجات يجب أن تكون بين 0 و100");
            }

            return value;
        });

        if (attendance === "" || !Number.isFinite(Number(attendance))) {
            throw new Error("أدخل نسبة حضور صحيحة");
        }

        this.#attendance = Number(attendance);

        if (this.#attendance < 0 || this.#attendance > 100) {
            throw new Error("الحضور يجب أن يكون بين 0 و100");
        }
    }

    // Calculate average using reduce
    get average() {
        return this.#grades.reduce((sum, grade) => sum + grade, 0)
            / this.#grades.length;
    }

    get attendance() {
        return this.#attendance;
    }

    // Calculate letter grade
    get letterGrade() {
        if (this.average >= 90) return "A";
        else if (this.average >= 80) return "B";
        else if (this.average >= 70) return "C";
        else if (this.average >= 60) return "D";
        else if (this.average >= 50) return "E";
        else return "F";
    }

    // Determine pass or fail
    get result() {
        return this.average >= 50 && this.#attendance >= 75
            ? "ناجح"
            : "راسب";
    }
}

// 2. Students Array
const students = [];

// 3. DOM Elements
const form = document.getElementById("studentForm");

const studentName = document.getElementById("studentName");
const grade1 = document.getElementById("grade1");
const grade2 = document.getElementById("grade2");
const grade3 = document.getElementById("grade3");
const attendance = document.getElementById("attendance");

const studentsList = document.getElementById("studentsList");
const studentCount = document.getElementById("studentCount");

const committeeBtn = document.getElementById("committeeBtn");

const reportBox = document.getElementById("reportBox");
const errorBox = document.getElementById("errorBox");
const successBox = document.getElementById("successBox");

// 4. Display Students
function renderStudents() {
    studentsList.innerHTML = "";

    if (students.length === 0) {
        studentsList.textContent = "لا يوجد طلاب حتى الآن";
    }

    students.forEach((student, index) => {
        const card = document.createElement("div");
        card.className = "alert alert-light border";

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

    studentCount.textContent = `عدد الطلاب: ${students.length}`;
}

// 5. Add Student
form.addEventListener("submit", function (event) {
    event.preventDefault();

    errorBox.classList.add("d-none");
    successBox.classList.add("d-none");

    try {
        const student = new Student(
            studentName.value,
            [
                grade1.value,
                grade2.value,
                grade3.value
            ],
            attendance.value
        );

        students.push(student);

        renderStudents();

        form.reset();

        successBox.textContent = "تمت إضافة الطالب بنجاح";
        successBox.classList.remove("d-none");

    } catch (error) {
        errorBox.textContent = error.message;
        errorBox.classList.remove("d-none");
    }
});

// 6. Mercy Committee
committeeBtn.addEventListener("click", function () {
    reportBox.innerHTML = "";

    // Filter students eligible for mercy committee
    const eligibleStudents = students.filter(student =>
        student.average >= 40 && student.average < 50
    );

    if (eligibleStudents.length === 0) {
        reportBox.textContent =
            "لا يوجد طلاب مستحقون للجنة الرأفة";
        return;
    }

    // Add 5 marks using map
    const updatedStudents = eligibleStudents.map(student => ({
        name: student.name,
        oldAverage: student.average,
        newAverage: Math.min(student.average + 5, 100)
    }));

    // Calculate general average using reduce
    const totalAverage = updatedStudents.reduce(
        (sum, student) => sum + student.newAverage,
        0
    );

    const generalAverage =
        totalAverage / updatedStudents.length;

    // Create report
    const report = document.createElement("div");
    report.className = "alert alert-primary";

    const title = document.createElement("h4");
    title.textContent = "التقرير النهائي للجنة الرأفة";

    const count = document.createElement("p");
    count.textContent =
        `عدد الطلاب المستحقين: ${updatedStudents.length}`;

    const list = document.createElement("ul");

    updatedStudents.forEach(student => {
        const item = document.createElement("li");

        item.textContent =
            `${student.name}: ${student.oldAverage.toFixed(2)} ` +
            `← ${student.newAverage.toFixed(2)}`;

        list.appendChild(item);
    });

    const average = document.createElement("h5");
    average.textContent =
        `المتوسط العام بعد الرأفة: ${generalAverage.toFixed(2)}`;

    report.appendChild(title);
    report.appendChild(count);
    report.appendChild(list);
    report.appendChild(average);

    reportBox.appendChild(report);
});
