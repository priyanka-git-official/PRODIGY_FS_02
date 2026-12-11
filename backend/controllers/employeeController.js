import Employee from "../models/Employee.js";

// Validate Employee Data
const validateEmployee = (data) => {
    const { name, email, department, position, salary, phone } = data;

    if (!name || name.trim().length < 3) {
        return "Name must contain at least 3 characters.";
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        return "Please enter a valid email address.";
    }

    if (!department || department.trim().length < 2) {
        return "Department must contain at least 2 characters.";
    }

    if (!position || position.trim().length < 2) {
        return "Position must contain at least 2 characters.";
    }

    if (!Number.isFinite(Number(salary)) || Number(salary) <= 0) {
        return "Salary must be greater than zero.";
    }

    if (!phone || !/^[0-9]{10}$/.test(phone.trim())) {
        return "Please enter a valid 10-digit phone number.";
    }

    return null;
};

// Add Employee
export const addEmployee = async (req, res) => {
    try {
        const validationError = validateEmployee(req.body);

        if (validationError) {
            return res.status(400).json({ message: validationError });
        }

        const employee = await Employee.create({
            ...req.body,
            name: req.body.name.trim(),
            email: req.body.email.trim().toLowerCase(),
            department: req.body.department.trim(),
            position: req.body.position.trim(),
            phone: req.body.phone.trim(),
            salary: Number(req.body.salary)
        });

        res.status(201).json({
            message: "Employee added successfully.",
            employee
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                message: "An employee with this email already exists."
            });
        }

        res.status(500).json({ message: error.message });
    }
};

// Get All Employees
export const getEmployees = async (req, res) => {
    try {
        const employees = await Employee.find().sort({ createdAt: -1 });
        res.json(employees);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update Employee
export const updateEmployee = async (req, res) => {
    try {
        const validationError = validateEmployee(req.body);

        if (validationError) {
            return res.status(400).json({ message: validationError });
        }

        const employee = await Employee.findByIdAndUpdate(
            req.params.id,
            {
                ...req.body,
                name: req.body.name.trim(),
                email: req.body.email.trim().toLowerCase(),
                department: req.body.department.trim(),
                position: req.body.position.trim(),
                phone: req.body.phone.trim(),
                salary: Number(req.body.salary)
            },
            { new: true, runValidators: true }
        );

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found."
            });
        }

        res.json({
            message: "Employee updated successfully.",
            employee
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                message: "An employee with this email already exists."
            });
        }

        res.status(500).json({ message: error.message });
    }
};

// Delete Employee
export const deleteEmployee = async (req, res) => {
    try {
        const employee = await Employee.findByIdAndDelete(req.params.id);

        if (!employee) {
            return res.status(404).json({
                message: "Employee not found."
            });
        }

        res.json({ message: "Employee deleted successfully." });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};