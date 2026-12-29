// Day 6 - TypeScript: classes, access modifiers, inheritance

type Department = "Engineering" | "HR" | "Finance" | "Marketing" | "Sales";

class Employee {
  private static nextId = 1;

  readonly id: number;
  protected salary: number;

  constructor(
    public name: string,
    public email: string,
    public department: Department,
    salary: number
  ) {
    this.id = Employee.nextId++;
    this.salary = salary;
  }

  getSalary(): number {
    return this.salary;
  }

  giveRaise(percent: number): number {
    if (percent <= 0) throw new Error("Raise percent must be positive");
    this.salary = Math.round(this.salary * (1 + percent / 100));
    return this.salary;
  }

  describe(): string {
    return `#${this.id} ${this.name} - ${this.department} - ₹${this.salary}`;
  }
}

// Inheritance: Manager extends Employee and adds team behaviour
class Manager extends Employee {
  private team: Employee[] = [];

  addToTeam(employee: Employee): void {
    this.team.push(employee);
  }

  teamSize(): number {
    return this.team.length;
  }

  override describe(): string {
    return `${super.describe()} (manages ${this.teamSize()} people)`;
  }
}

const aarav = new Employee("Aarav Sharma", "aarav.sharma@example.com", "Engineering", 85000);
const rohan = new Manager("Rohan Mehta", "rohan.mehta@example.com", "Engineering", 115000);
rohan.addToTeam(aarav);
aarav.giveRaise(10);

console.log(aarav.describe());
console.log(rohan.describe());

export { Department, Employee, Manager };
