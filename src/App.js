import "./App.css";

// Base Class
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  getRole() {
    return "Person";
  }

  introduce() {
    return `Hello, my name is ${this.name}.`;
  }
}

// Student Class
class Student extends Person {
  constructor(name, age, course) {
    super(name, age);
    this.course = course;
  }

  getRole() {
    return "Student";
  }

  introduce() {
    return `Hello, I am ${this.name}, studying ${this.course}.`;
  }
}

// Teacher Class
class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }

  getRole() {
    return "Teacher";
  }

  introduce() {
    return `Hello, I am ${this.name}, I teach ${this.subject}.`;
  }
}

function App() {
  const people = [
    new Person("Alex Johnson", 30),
    new Student("Emma Watson", 20, "Computer Science"),
    new Teacher("Mr. Smith", 45, "Mathematics")
  ];

  return (
    <div className="container">
      <h1>Person Class Hierarchy</h1>

      {people.map((person, index) => (
        <div className="card" key={index}>
          <h2>
            {person.name} ({person.getRole()})
          </h2>
          <p><strong>Age:</strong> {person.age}</p>
          <p className="intro">{person.introduce()}</p>
        </div>
      ))}
    </div>
  );
}

export default App;
