import Student from "../models/student.js";

// GET all students — GET /api/students (add ?className=7 to filter by class)
export const getAllStudents = async (req, res) => {
  const filter = req.query.className ? { className: req.query.className } : {};
  const students = await Student.find(filter).sort({ className: 1, rollNumber: 1 });
  res.json(students);
};

// GET one student — GET /api/students/:id
export const getStudentById = async (req, res) => {
  const student = await Student.findById(req.params.id);
  if (!student) return res.status(404).json({ message: "Student not found" });
  res.json(student);
};

// CREATE — POST /api/students
export const createStudent = async (req, res) => {
  const student = await Student.create(req.body);
  res.status(201).json(student);
};

// UPDATE — PUT /api/students/:id
export const updateStudent = async (req, res) => {
  const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!student) return res.status(404).json({ message: "Student not found" });
  res.json(student);
};

// DELETE — DELETE /api/students/:id
export const deleteStudent = async (req, res) => {
  const student = await Student.findByIdAndDelete(req.params.id);
  if (!student) return res.status(404).json({ message: "Student not found" });
  res.json({ message: "Student deleted" });
};