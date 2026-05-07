import { api, ApiError } from './api';

const transformTeacherDataToBackend = (teacherData) => {
  return {
    fullname: teacherData.name || teacherData.fullname || '',
    degree: teacherData.degree || '',
    contact: teacherData.phoneNumber || teacherData.phone || teacherData.contact || '',
    assignedclass: teacherData.classes || teacherData.assignedclass || [],
    subject: teacherData.subjects || teacherData.subject || []
  };
};

const transformTeacherDataToFrontend = (backendTeacher) => {
  return {
    id: backendTeacher._id,
    name: backendTeacher.fullname,
    degree: backendTeacher.degree,
    phoneNumber: backendTeacher.contact,
    phone: backendTeacher.contact,
    classes: backendTeacher.assignedclass || [],
    subjects: backendTeacher.subject || [],
    createdAt: backendTeacher.createdAt,
    updatedAt: backendTeacher.updatedAt
  };
};

export const teacherUtils = {
  async getAllTeachers() {
    try {
      const response = await api.get('/teachers/getAll');
      const backendTeachers = response.data || [];
      return backendTeachers.map(transformTeacherDataToFrontend);
    } catch (error) {
      console.error('Error getting teachers:', error);
      throw error;
    }
  },

  async addTeacher(teacherData) {
    try {
      const backendData = transformTeacherDataToBackend(teacherData);
      const response = await api.post('/teachers/create', backendData);
      return transformTeacherDataToFrontend(response.data);
    } catch (error) {
      console.error('Error adding teacher:', error);
      throw error;
    }
  },

  async updateTeacher(teacherId, updates) {
    try {
      const backendData = transformTeacherDataToBackend(updates);
      const response = await api.put(`/teachers/update/${teacherId}`, backendData);
      return transformTeacherDataToFrontend(response.data);
    } catch (error) {
      console.error('Error updating teacher:', error);
      throw error;
    }
  },

  async deleteTeacher(teacherId) {
    try {
      await api.delete(`/teachers/delete/${teacherId}`);
      return true;
    } catch (error) {
      console.error('Error deleting teacher:', error);
      throw error;
    }
  },

  async getTeacherById(teacherId) {
    try {
      const teachers = await this.getAllTeachers();
      return teachers.find(t => t.id === teacherId) || null;
    } catch (error) {
      console.error('Error getting teacher by ID:', error);
      return null;
    }
  },

  async searchTeachers(query) {
    try {
      const teachers = await this.getAllTeachers();
      const lowercaseQuery = query.toLowerCase();
      
      return teachers.filter(t => 
        t.name.toLowerCase().includes(lowercaseQuery) ||
        (t.subjects || []).join(' ').toLowerCase().includes(lowercaseQuery) ||
        t.degree.toLowerCase().includes(lowercaseQuery) ||
        t.phone.includes(query)
      );
    } catch (error) {
      console.error('Error searching teachers:', error);
      return [];
    }
  },

  async getTeachersBySubject(subject) {
    try {
      const teachers = await this.getAllTeachers();
      return teachers.filter(t => 
        t.subjects && t.subjects.includes(subject)
      );
    } catch (error) {
      console.error('Error getting teachers by subject:', error);
      return [];
    }
  },

  async getTeachersByClass(className) {
    try {
      const teachers = await this.getAllTeachers();
      return teachers.filter(t => 
        t.classes && t.classes.includes(className)
      );
    } catch (error) {
      console.error('Error getting teachers by class:', error);
      return [];
    }
  },

  async getTeacherStats() {
    try {
      const teachers = await this.getAllTeachers();
      const stats = {
        totalTeachers: teachers.length,
        subjectsTaught: new Set(),
        classesCovered: new Set(),
        averageExperience: 0
      };

      teachers.forEach(teacher => {
        if (teacher.subjects) {
          teacher.subjects.forEach(subject => stats.subjectsTaught.add(subject));
        }
        if (teacher.classes) {
          teacher.classes.forEach(className => stats.classesCovered.add(className));
        }
      });

      stats.subjectsTaught = Array.from(stats.subjectsTaught);
      stats.classesCovered = Array.from(stats.classesCovered);

      return stats;
    } catch (error) {
      console.error('Error getting teacher stats:', error);
      return {
        totalTeachers: 0,
        subjectsTaught: [],
        classesCovered: [],
        averageExperience: 0
      };
    }
  }
};
