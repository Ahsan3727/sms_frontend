import { api } from './api';

const transformStudentDataToBackend = (studentData) => {
  return {
    firstname: studentData.firstName || studentData.firstname || '',
    lastname: studentData.lastName || studentData.lastname || '',
    class: studentData.className || studentData.class || '',
    phone: studentData.phoneNumber || studentData.phone || '',
    monthlyFee: studentData.adminFee || studentData.monthlyFee || 0,
    fees: studentData.fees || [],
    ...(studentData.paid !== undefined && { paid: studentData.paid })
  };
};

const getPaidMonthsFromFees = (fees) => {
  if (!fees || !Array.isArray(fees)) return [];
  const monthNames = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const currentYear = new Date().getFullYear();
  return fees
    .filter(fee => fee.status === 'paid')
    .map(fee => {
      const monthIndex = monthNames.indexOf(fee.month);
      return `${currentYear}-${monthIndex + 1}`;
    });
};

const transformStudentDataToFrontend = (backendStudent) => {
  const adminFee = backendStudent.monthlyFee || 0;
  const paidMonths = getPaidMonthsFromFees(backendStudent.fees);
  return {
    id: backendStudent._id,
    name: `${backendStudent.firstname} ${backendStudent.lastname}`,
    firstName: backendStudent.firstname,
    lastName: backendStudent.lastname,
    className: backendStudent.class,
    phoneNumber: backendStudent.phone,
    status: backendStudent.paid ? 'Paid' : 'Unpaid',
    paid: backendStudent.paid,
    fees: backendStudent.fees || [],
    adminFee: adminFee,
    paidMonths: paidMonths,
    createdAt: backendStudent.createdAt,
    updatedAt: backendStudent.updatedAt
  };
};

export const studentUtils = {
  async getAllStudents() {
    try {
      const response = await api.get('/students/getAll');
      const backendStudents = response.data || [];
      return backendStudents.map(transformStudentDataToFrontend);
    } catch (error) {
      console.error('Error getting students:', error);
      throw error;
    }
  },

  async addStudent(studentData) {
    try {
      const backendData = transformStudentDataToBackend(studentData);
      const response = await api.post('/students/create', backendData);
      return transformStudentDataToFrontend(response.data);
    } catch (error) {
      console.error('Error adding student:', error);
      throw error;
    }
  },

  async updateStudent(studentId, updates) {
    try {
      const backendData = transformStudentDataToBackend(updates);
      const response = await api.put(`/students/update/${studentId}`, backendData);
      return transformStudentDataToFrontend(response.data);
    } catch (error) {
      console.error('Error updating student:', error);
      throw error;
    }
  },

  async deleteStudent(studentId) {
    try {
      await api.delete(`/students/delete/${studentId}`);
      return true;
    } catch (error) {
      console.error('Error deleting student:', error);
      throw error;
    }
  },

  async getStudentById(studentId) {
    try {
      const students = await this.getAllStudents();
      return students.find(s => s.id === studentId) || null;
    } catch (error) {
      console.error('Error getting student by ID:', error);
      return null;
    }
  },

  async getStudentsByStatus(status) {
    try {
      if (status === 'Paid') {
        const response = await api.get('/students/paid');
        return (response.data || []).map(transformStudentDataToFrontend);
      } else if (status === 'Unpaid') {
        const response = await api.get('/students/unpaid');
        return (response.data || []).map(transformStudentDataToFrontend);
      }
      return [];
    } catch (error) {
      console.error('Error getting students by status:', error);
      return [];
    }
  },

  async searchStudents(query) {
    try {
      const students = await this.getAllStudents();
      const lowercaseQuery = query.toLowerCase();
      return students.filter(s =>
        s.name.toLowerCase().includes(lowercaseQuery) ||
        s.className.toLowerCase().includes(lowercaseQuery) ||
        s.phoneNumber.includes(query)
      );
    } catch (error) {
      console.error('Error searching students:', error);
      return [];
    }
  },

  async getPaymentStats() {
    try {
      const students = await this.getAllStudents();
      const currentYear = new Date().getFullYear();
      const currentMonth = new Date().getMonth() + 1;
      const currentMonthKey = `${currentYear}-${currentMonth}`;
      const stats = { totalStudents: students.length, paidStudents: 0, unpaidStudents: 0, totalRevenue: 0, currentMonthRevenue: 0 };
      students.forEach(student => {
        const isCurrentMonthPaid = student.paidMonths?.includes(currentMonthKey);
        if (isCurrentMonthPaid) {
          stats.paidStudents++;
          stats.currentMonthRevenue += student.adminFee || 0;
        } else {
          stats.unpaidStudents++;
        }
        if (student.paidMonths && student.adminFee) {
          stats.totalRevenue += student.paidMonths.length * student.adminFee;
        }
      });
      return stats;
    } catch (error) {
      console.error('Error getting payment stats:', error);
      return { totalStudents: 0, paidStudents: 0, unpaidStudents: 0, totalRevenue: 0, currentMonthRevenue: 0 };
    }
  },

  async toggleMonthPayment(studentId, monthKey, adminFee) {
    try {
      const student = await this.getStudentById(studentId);
      if (!student) throw new Error('Student not found');

      const [year, month] = monthKey.split('-').map(Number);
      const monthNames = ["January","February","March","April","May","June","July","August","September","October","November","December"];
      const monthName = monthNames[month - 1];
      let fees = student.fees || [];
      const feeAmount = adminFee || student.adminFee || 0;

      const existingFeeIndex = fees.findIndex(fee => fee.month === monthName);
      if (existingFeeIndex !== -1) {
        fees.splice(existingFeeIndex, 1);
      } else {
        fees.push({
          month: monthName,
          status: 'paid',
          totalFee: feeAmount,
          paidAmount: feeAmount,
          paidDate: new Date()
        });
      }

      return await this.updateStudent(studentId, {
        firstName: student.firstName,
        lastName: student.lastName,
        className: student.className,
        phoneNumber: student.phoneNumber,
        adminFee: student.adminFee,
        fees: fees,
      });
    } catch (error) {
      console.error('Error toggling month payment:', error);
      throw error;
    }
  },

  async getOverdueStudents() {
    try {
      const students = await this.getAllStudents();
      const currentYear = new Date().getFullYear();
      const currentMonth = new Date().getMonth();
      const monthNames = ["January","February","March","April","May","June","July","August","September","October","November","December"];
      return students.filter(student => {
        if (student.status === 'Paid') return false;
        return monthNames.some((_, index) => {
          if (index > currentMonth) return false;
          const monthKey = `${currentYear}-${index + 1}`;
          return !student.paidMonths?.includes(monthKey);
        });
      });
    } catch (error) {
      console.error('Error getting overdue students:', error);
      return [];
    }
  },

  async initializeSampleData() {
    console.log('Sample data initialization skipped - using backend API');
  }
};