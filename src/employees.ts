interface Employee {
  id: number;
  name: string;
  position: string;
  salary: number;
}

const employees: Employee[] = [
  { id: 1, name: "Alice", position: "Developer", salary: 30000 },
  { id: 2, name: "Bob", position: "Designer", salary: 28000 },
  { id: 3, name: "Charlie", position: "Manager", salary: 40000 },
];

function findEmployeeByName(name: string): Employee | undefined {
  return employees.find(emp => emp.name.toLowerCase() === name.toLowerCase());
}

console.log("📋 พนักงานทั้งหมด:");
employees.forEach(emp => {
  console.log(`ID: ${emp.id}, Name: ${emp.name}, Position: ${emp.position}, Salary: ${emp.salary}`);
});

const searchName = "Bob";
const found = findEmployeeByName(searchName);
console.log(`\n🔍 ผลการค้นหาพนักงานชื่อ "${searchName}":`);
if (found) {
  console.log(`พบ: ID: ${found.id}, Name: ${found.name}, Position: ${found.position}, Salary: ${found.salary}`);
} else {
  console.log("ไม่พบพนักงานที่ค้นหา");
}

class Course {
  constructor(
    public courseName: string,
    public grade: number
  ) {}
}

class Student {
  public courses: Course[] = [];

  constructor(
    public studentID: number,
    public name: string,
    courses: Course[]
  ) {
    this.courses = courses;
  }

  addCourse(course: Course): void {
    this.courses.push(course);
  }

  getAverage(): number {
    const total = this.courses.reduce((sum, course) => sum + course.grade, 0);
    return total / this.courses.length;
  }

  showInfo(): void {
    console.log(`\n👨‍🎓 รหัส: ${this.studentID}, ชื่อ: ${this.name}`);
    this.courses.forEach((course, index) => {
      console.log(`  ${index + 1}. ${course.courseName}: ${course.grade}`);
    });
    console.log(`  🎯 เกรดเฉลี่ย: ${this.getAverage().toFixed(2)}`);
  }
}

const students: Student[] = [
  new Student(101, "David", [
    new Course("Math", 85),
    new Course("English", 80),
    new Course("Physics", 90),
    new Course("Programming", 88),
  ]),
  new Student(102, "Eva", [
    new Course("Math", 70),
    new Course("English", 75),
    new Course("Biology", 68),
    new Course("Chemistry", 80),
  ]),
  new Student(103, "Frank", [
    new Course("Math", 95),
    new Course("English", 85),
    new Course("History", 78),
    new Course("Programming", 92),
  ])
];

console.log("\n📚 ข้อมูลนักศึกษาทั้งหมด (ก่อนเพิ่มรายวิชา):");
students.forEach(s => s.showInfo());

students[0].addCourse(new Course("AI", 91));
students[1].addCourse(new Course("Data Science", 82));
students[2].addCourse(new Course("Cybersecurity", 89));

console.log("\n📚 ข้อมูลนักศึกษาทั้งหมด (หลังเพิ่มรายวิชา):");
students.forEach(s => s.showInfo());
