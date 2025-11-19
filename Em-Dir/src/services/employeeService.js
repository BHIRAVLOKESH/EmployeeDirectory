// Simple in-memory "database" just to avoid setting up json-server for this assignment.
// Each employee has: id, name, role, department.

let employees = [
  { id: 1, name: "Bhirav Lokesh", role: "Frontend Developer", department: "Computer Engineering" },
  { id: 2, name: "Sarayu", role: "Backend Developer", department: "Computer Engineering" },
  { id: 3, name: "Kallakuri Lokesh", role: "Full stack developer", department: "Computer Engineering" },
  { id: 4, name: "Arayan", role: "Product Manager", department: "Product" },
  { id: 5, name: "Vamsi krishna", role: "Marketing Specialist", department: "Marketing" },
  { id: 6, name: "Krishna Prasad", role: "Devops Engineer", department: "Engineering" },
  { id: 7, name: "Renuka", role: "HR Manager", department: "People" },
  { id: 8, name: "Sai Harish", role: "Data Analyst", department: "Engineering" }
];

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

export const getEmployees = async () => {
  await delay(300);
  
  return employees.slice();
};

export const addEmployee = async (data) => {
  await delay(300);

  const newId = employees.length > 0 ? Math.max(...employees.map(e => e.id)) + 1 : 1;

  const newEmp = { id: newId, ...data };
  employees.push(newEmp);

  return newEmp;
};

export const updateEmployee = async (id, updated) => {
  await delay(300);

  const emp = employees.find(e => e.id === id);
  if (!emp) {
    throw new Error("Employee not found");
  }

  
  Object.assign(emp, updated);
  return { ...emp };
};

export const deleteEmployee = async (id) => {
  await delay(200);

  const oldLen = employees.length;
  employees = employees.filter(e => e.id !== id);

  if (employees.length === oldLen) {
    throw new Error("Employee not found");
  }

  return true;
};
