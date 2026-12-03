class Student {
    #grades;
    #attendance;

    constructor(name, g1, g2, g3, attendance) {
        if (!name.trim()) throw new Error("أدخل اسم الطالب");

        this.name = name.trim();
        this.#grades = [g1, g2, g3].map(Number);
        this.#attendance = Number(attendance);

        [...this.#grades, this.#attendance].forEach(n => {
            if (!Number.isFinite(n) || n < 0 || n > 100)
                throw new Error("الدرجات والحضور يجب أن تكون من 0 إلى 100");
        });
    }

    get average() {
        return this.#grades.reduce((sum, grade) => sum + grade, 0) / 3;
    }

    get attendance() {
        return this.#attendance;
    }

    get letterGrade() {
        const a = this.average;
        if (a >= 90) return "A";
        if (a >= 80) return "B";
        if (a >= 70) return "C";
        if (a >= 60) return "D";
        if (a >= 50) return "E";
        return "F";
    }

    get result() {
        return this.average >= 50 && this.attendance >= 75
            ? "ناجح" : "راسب";
    }
}

const students = [];

const form = document.getElementById("studentForm");
const nameInput = document.getElementById("studentName");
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

function renderStudents() {
    studentsList.innerHTML = "";

    students.forEach(student => {
        const card = document.createElement("div");
        card.className = "alert alert-light border mb-2";

        const info = document.createElement("div");
        info.textContent =
            `الطالب: ${student.name} | المتوسط: ${student.average.toFixed(2)} | التقدير: ${student.letterGrade} | الحضور: ${student.attendance}% | النتيجة: ${student.result}`;

        card.appendChild(info);
        studentsList.appendChild(card);
    });

    studentCount.textContent = `عدد الطلاب: ${students.length}`;
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    errorBox.classList.add("d-none");
    successBox.classList.add("d-none");

    try {
        const student = new Student(
            nameInput.value,
            grade1.value,
            grade2.value,
            grade3.value,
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

committeeBtn.addEventListener("click", function() {
    const eligible = students.filter(student =>
        student.average >= 40 && student.average < 50
    );

    const updated = eligible.map(student => ({
        name: student.name,
        average: Math.min(student.average + 5, 100)
    }));

    const total = updated.reduce(
        (sum, student) => sum + student.average, 0
    );

    const generalAverage = updated.length
        ? (total / updated.length).toFixed(2)
        : "0.00";

    if (!updated.length) {
        reportBox.textContent =
            "لا يوجد طلاب يستحقون لجنة الرأفة.";
        return;
    }

    reportBox.innerHTML = "";

    const title = document.createElement("h5");
    title.textContent = "تقرير لجنة الرأفة";

    const list = document.createElement("ul");

    updated.forEach(student => {
        const item = document.createElement("li");
        item.textContent =
            `${student.name}: ${student.average.toFixed(2)}`;
        list.appendChild(item);
    });

    const summary = document.createElement("p");
    summary.textContent =
        `عدد الطلاب: ${updated.length} | المتوسط العام بعد الرأفة: ${generalAverage}`;

    reportBox.append(title, list, summary);
});
