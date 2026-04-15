export interface User {
  id?: string;
  firstName: string;
  lastName: string;
  email: string;
  age: number;
  country: string;
  phone: string;
  gender: string;
}

const firstNames = [
  "James", "John", "Robert", "Michael", "William", "David", "Richard", "Joseph", 
  "Thomas", "Charles", "Mary", "Patricia", "Jennifer", "Linda", "Barbara", "Elizabeth",
  "Susan", "Jessica", "Sarah", "Karen", "Nancy", "Betty", "Margaret", "Sandra"
];

const lastNames = [
  "Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis",
  "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson",
  "Thomas", "Taylor", "Moore", "Jackson", "Martin", "Lee", "Perez", "Thompson"
];

const countries = [
  "USA", "Canada", "UK", "Australia", "Germany", "France", "Spain", "Italy",
  "Netherlands", "Sweden", "Norway", "Denmark", "Ireland", "Switzerland", "Austria"
];

const genders = ["Male", "Female"];

// Generate mock users data
export function generateMockUsers(count: number): User[] {
  const users: User[] = [];
  
  for (let i = 0; i < count; i++) {
    const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    
    users.push({
      id: `user-${i}`,
      firstName,
      lastName,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@example.com`,
      age: Math.floor(Math.random() * 50) + 18,
      country: countries[Math.floor(Math.random() * countries.length)],
      phone: `+1${Math.floor(Math.random() * 9000000000) + 1000000000}`,
      gender: genders[Math.floor(Math.random() * genders.length)],
    });
  }
  
  return users;
}
