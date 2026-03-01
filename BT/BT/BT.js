let students = [
    { id: 1, name: "Nguyen Van An", age: 20, gpa: 8.5, status: "active" },
    { id: 2, name: "Tran Thi Bich", age: 17, gpa: 7.2, status: "active" },
    { id: 3, name: "Le Hoang Cuong", age: 22, gpa: 9.1, status: "inactive" },
    { id: 4, name: "Pham Thi Dung", age: 19, gpa: 6.8, status: "active" },
];
let nextID = 5;
const creatStudent = () => {
    let name = prompt("Enter student name :");
    if (name.trim() === "") return alert("Name cannot be empty!");

    let age = parseInt(prompt("Enter age: "));
    if (age <= 0) return alert("Invalid age!");

    let gpa = parseFloat(prompt("Enter GPA (0.0 - 10.0"));
    if (gpa < 0 || gpa > 10) return alert("Invalid GPA!");
    let status = prompt("Enter startus (active / inactive)").trim().toLocaleLowerCase();
    if (status !== "active" && status !== "inactive")
        return alert(`Status must be "active" or "inactive"!`)
    let newStudent = {
        id: nextID++,
        name: name,
        age: age,
        gpa: gpa,
        status: status,


    }
    students.push(newStudent)
    console.log("check add", students);
    alert(`students add succesfully\n ID : ${newStudent.id} | Name : ${newStudent.name} | Age: ${newStudent.gpa} | Status: ${newStudent.status}`);
}

const readStudent = () => {
    let newArr = students.forEach(value => {
        alert(`ID : ${student.id} | Name : ${student.name} | Age: ${student.gpa} | Status: ${student.status}`);
        let result = alert(newArr);
        return result;
    })
}
const filterScholarship = () => {
    let studentGoodGpa = students.filter((value) => value.gpa > 8);
    let result = studentGoodGpa.map(student => `ID: ${student.id}| Name: ${student.name}|Age: ${student.age}|Gpa: ${student.gpa}|Status: ${student.status}`).join("\n")
    return alert(result);
}

const updateStudent = () => {
    let id = parseInt(prompt("Nhập ID sinh viên cần cập nhật"));
    const student = students.find(s => s.id === id);

    if (!student) {
        return alert(` không tìm thấy sinh viên với ID : ${id}`);
    }
    alert(` Đã tìm thấy sinh viên`);

    let newName = prompt(` Nhập tên mới của sinh viên `);

    let newGPA = parseFloat(prompt(` Nhập GPA mới `));

    alert("Cập nhật sinh viên thành công");
}
const deleteStudent = () => {
    const id = parseInt(prompt("Nhập ID sinh viên cần xóa:"));
    const index = students.findIndex(s => s.id === id);

    if (index === -1) return alert(`Không tìm thấy sinh viên với ID: ${id}`);

    const removed = students[index];

    const confirmDelete = prompt(`Bạn có chắc chắn muốn xóa?\n\nGõ "yes" để xác nhận:`);
    if (confirmDelete && confirmDelete.trim().toLowerCase() === "yes") {
        students.splice(index, 1);
        alert(`Đã xóa sinh viên "${removed.name}".`);
    } else {
        alert("Hủy thao tác xóa.");
    }
};

const complianceVerify = () => {
    let under18 = students.some(value => value.age <= 18);
    let fullActive = students.every(value => value.status === "actvie");

    alert(`Compiled Succes :
        Students under 18 : ${under18},
        Status active : ${fullActive},
    `);
}

const academicStats = () => {
    if (students.length === 0) return alert("Danh sách sinh viên trống!");

    const gpaList = students.map(s => s.gpa);

    const totalGpa = gpaList.reduce((sum, gpa) => sum + gpa, 0);

    const averageGpa = totalGpa / gpaList.length;

    alert(`Điểm trung bình GPA của toàn bộ danh sách là: ${averageGpa.toFixed(2)}`);
};

const dataNormalization = () => {
    let upperNames = students.map(s => s.name.toUpperCase());

    alert("Normalized Names:\n" + upperNames.join("\n"));
};

const showMenu = () => {
    let choice = +prompt(`
===== STUDENT MANAGEMENT SYSTEM =====
1. Create Student
2. Read All Students
3. Filter Scholarship Candidates (GPA > 8.0)
4. Update Student Profile
5. Delete Record
6. Compliance Verification
7. Academic Statistics
8. Data Normalization
0. Exit
=====================================
Enter your choice:`)
    return choice;
};

const main = () => {
    let condition = true;
    while (condition) {

        switch (showMenu()) {
            case 1:
                creatStudent();
                break;
            case 2:
                readStudent();
                break;
            case 3:
                filterScholarship();
                break;
            case 4:
                updateStudent();
                break;
            case 5:
                deleteStudent();
                break;
            case 6:
                complianceVerify();
                break;
            case 7:
                academicStats();
                break;
            case 8:
                dataNormalization();
                break;
            case 0:
                alert("Goodbye! Thank you for using Student Management System.");
                condition = false;
                break;
            default:
                break;
        }
    }
}
main();
