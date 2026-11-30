import mongoose from "mongoose";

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

export default mongoose.model('Student', studentSchema);