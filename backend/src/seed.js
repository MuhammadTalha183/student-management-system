// seed.js — run ONCE from the backend root: node seed.js
import mongoose from "mongoose"
import dotenv from "dotenv"

dotenv.config()

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  fatherName: { type: String, required: true, trim: true },
  rollNumber: { type: String, required: true, unique: true },
  className: { type: Number, required: true, min: 5, max: 10 },
  section: { type: String, required: true, enum: ['A', 'B'] },
  gender: { type: String, required: true, enum: ['Male', 'Female'] },
  age: { type: Number, required: true },
  dateOfBirth: { type: Date, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  phone: { type: String, required: true },
  guardianName: { type: String, required: true },
  guardianPhone: { type: String, required: true },
  address: { type: String, required: true },
  admissionDate: { type: Date, default: Date.now },
  status: { type: String, enum: ['Active', 'Inactive'], default: 'Active' }
}, { timestamps: true });

const Student = mongoose.model('Student', studentSchema);

const firstNames = ['Ahmed','Ayesha','Ali','Fatima','Hassan','Maryam','Bilal','Zainab','Usman','Hira','Hamza','Sana','Umar','Mahnoor','Daniyal','Iqra','Arham','Alina','Rayyan','Dua','Abdullah','Amna','Fahad','Noor','Huzaifa','Anaya','Talha','Zoya','Ibrahim','Laiba','Mustafa','Areeba','Shahzaib','Hiba','Rehan','Wania','Saad','Manahil','Farhan','Aiza'];
const lastNames = ['Khan','Ahmed','Ali','Malik','Hussain','Raza','Siddiqui','Qureshi','Sheikh','Chaudhry','Akhtar','Iqbal','Nawaz','Butt','Rana','Mirza','Hashmi','Abbasi','Javed','Anwar'];
const areas = ['Gulshan-e-Iqbal','North Nazimabad','Malir','Korangi','Defence','Clifton','Saddar','Liaquatabad','Gulistan-e-Johar','PECHS'];

const students = [];
let n = 0;
for (let cls = 5; cls <= 10; cls++) {
  for (let i = 1; i <= 20; i++) {
    const first = firstNames[n % firstNames.length];
    const last = lastNames[(n * 7) % lastNames.length];
    const section = i <= 10 ? 'A' : 'B';
    const num = String(i <= 10 ? i : i - 10).padStart(2, '0');
    const age = cls + 5 + (n % 2);
    const birthYear = 2026 - age;
    students.push({
      name: `${first} ${last}`,
      fatherName: `${lastNames[(n * 3 + 1) % lastNames.length]} ${last}`,
      rollNumber: `${cls}-${section}-${num}`,
      className: cls,
      section,
      gender: n % 2 === 0 ? 'Male' : 'Female',
      age,
      dateOfBirth: new Date(birthYear, n % 12, (n % 28) + 1),
      email: `${first.toLowerCase()}.${last.toLowerCase()}${cls}${num}@student.edu.pk`,
      phone: `03${20 + (n % 79)}-${String(1000000 + (n * 137) % 8999999)}`,
      guardianName: `${lastNames[(n * 5 + 2) % lastNames.length]} ${last}`,
      guardianPhone: `03${20 + ((n + 11) % 79)}-${String(1000000 + (n * 211) % 8999999)}`,
      address: `House ${100 + n}, Street ${1 + (n % 9)}, ${areas[n % areas.length]}, Karachi`,
      admissionDate: new Date(2025, 2, 15),
      status: 'Active'
    });
    n++;
  }
}

await mongoose.connect(process.env.MONGODBURL1);
await Student.deleteMany({});
await Student.insertMany(students);
console.log(`Seeded ${students.length} students`);
await mongoose.disconnect();