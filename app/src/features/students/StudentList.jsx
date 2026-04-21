import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Edit2, Trash2, Search, Plus, UserPlus, Filter, Calendar, Mail, BookOpen, User } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import StudentFormModal from './StudentFormModal';

const containerVariants = {
  hidden: { opacity: 0, scale: 0.98 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0 }
};

export default function StudentList() {
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchStudents = async () => {
    setIsLoading(true);
    try {
      const response = await api.get(`/students?searchTerm=${searchTerm}`);  
      setStudents(response.data.items || []);
    } catch (error) {
      console.error('Fetch error:', error);
      toast.error('Failed to fetch students');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, [searchTerm]);

  const handleDelete = async (id) => {
    toast((t) => (
      <div className="flex flex-col gap-3">
        <span className="font-medium text-gray-800">Are you sure you want to delete this student?</span>
        <div className="flex gap-2">
          <button 
            onClick={async () => {
              toast.dismiss(t.id);
              try {
                await api.delete(`/students/${id}`);
                setStudents(students.filter(s => s.id !== id));
                toast.success('Student deleted successfully');
              } catch (error) {
                toast.error('Admin rights required for deletion.');
              }
            }}
            className="bg-red-500 text-white px-3 py-1.5 rounded-lg text-sm font-semibold hover:bg-red-600 transition-colors"
          >
            Delete
          </button>
          <button 
            onClick={() => toast.dismiss(t.id)}
            className="bg-gray-100 text-gray-600 px-3 py-1.5 rounded-lg text-sm font-semibold hover:bg-gray-200 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    ), { duration: 5000 });
  };

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="p-1"
    >
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-8 gap-6">
        <div>
          <h2 className="text-4xl font-extrabold tracking-tight">
            <span className="text-gradient">Student Directory</span>
          </h2>
          <p className="text-gray-500 mt-2 font-medium flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            Manage student enrollments and records with elegance
          </p>
        </div>

        <div className="flex flex-wrap w-full lg:w-auto gap-4">
          <div className="relative flex-1 lg:flex-none lg:w-80 group">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Search by name or course..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 outline-none transition-all shadow-sm hover:shadow-md"
            />
          </div>
          <button 
            onClick={() => { setEditingStudent(null); setIsModalOpen(true); }}
            className="flex items-center gap-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white px-6 py-3 rounded-2xl font-bold shadow-lg shadow-blue-200 hover:shadow-xl hover:shadow-blue-300 transform hover:-translate-y-1 transition-all active:scale-95"
          >
            <UserPlus size={20} /> Add Student
          </button>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white/70 backdrop-blur-xl border border-white rounded-[2rem] shadow-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/50 text-gray-500 text-xs font-bold uppercase tracking-widest border-b border-gray-100">
                <th className="p-6">Basic Info</th>
                <th className="p-6">Details</th>
                <th className="p-6">Course Path</th>
                <th className="p-6">Enrollment Date</th>
                <th className="p-6 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              <AnimatePresence>
                {!isLoading && students.map((student, index) => (
                  <motion.tr 
                    key={student.id}
                    variants={itemVariants}
                    exit={{ opacity: 0, scale: 0.95, x: 20 }}
                    className="hover:bg-blue-50/40 transition-all duration-300 group cursor-default"
                  >
                    <td className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="relative">
                          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-xl font-bold shadow-lg transform group-hover:rotate-6 transition-transform">
                            {student.name?.[0] || 'S'}
                          </div>
                          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 border-2 border-white rounded-full shadow-sm"></div>
                        </div>
                        <div>
                          <div className="font-bold text-gray-900 text-lg">{student.name}</div>
                          <div className="flex items-center gap-1.5 text-gray-500 text-sm mt-0.5">
                            <Mail size={14} className="text-blue-400" /> {student.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="p-6">
                      <div className="flex flex-col gap-1">
                        <span className="flex items-center gap-1.5 text-sm text-gray-600 font-medium">
                          <User size={14} className="text-purple-400" /> {student.age} Years Old
                        </span>
                      </div>
                    </td>
                    <td className="p-6">
                      <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-blue-100 text-blue-700 text-xs font-bold ring-4 ring-blue-50">
                        <BookOpen size={13} /> {student.course}
                      </span>
                    </td>
                    <td className="p-6">
                      <div className="flex items-center gap-2 text-gray-500 text-sm font-medium">
                        <Calendar size={14} className="text-gray-400" />
                        {student.createdDate ? new Date(student.createdDate).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' }) : 'N/A'}
                      </div>
                    </td>
                    <td className="p-6">
                      <div className="flex justify-center gap-3">
                        <motion.button 
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => { setEditingStudent(student); setIsModalOpen(true); }}
                          className="p-3 text-blue-600 bg-blue-50 hover:bg-blue-600 hover:text-white rounded-2xl transition-all duration-300 shadow-sm"
                          title="Edit Student"
                        >
                          <Edit2 size={18} />
                        </motion.button>
                        <motion.button 
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => handleDelete(student.id)}
                          className="p-3 text-red-600 bg-red-50 hover:bg-red-600 hover:text-white rounded-2xl transition-all duration-300 shadow-sm"
                          title="Delete Student"
                        >
                          <Trash2 size={18} />
                        </motion.button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
          
          {isLoading && (
            <div className="p-20 flex flex-col items-center justify-center gap-4">
              <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
              <p className="text-gray-400 font-medium animate-pulse">Gathering student records...</p>
            </div>
          )}

          {!isLoading && students.length === 0 && (
            <div className="py-20 flex flex-col items-center justify-center opacity-70">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <Search size={40} className="text-gray-300" />
              </div>
              <p className="text-xl font-bold text-gray-400">No students found</p>
              <p className="text-gray-400 mt-1">Try a different search term or add a new student.</p>
            </div>
          )}
        </div>
        
        <div className="p-6 bg-gray-50/50 border-t border-gray-100 flex justify-between items-center">
           <p className="text-sm text-gray-500 font-medium">Showing {students.length} students currently enrolled</p>
           <div className="flex gap-2">
             <button disabled className="px-4 py-2 bg-white border border-gray-200 text-gray-400 rounded-xl text-sm font-bold opacity-50 cursor-not-allowed">Previous</button>
             <button disabled className="px-4 py-2 bg-white border border-gray-200 text-gray-400 rounded-xl text-sm font-bold opacity-50 cursor-not-allowed">Next</button>
           </div>
        </div>
      </div>

      <StudentFormModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        student={editingStudent}
        onSuccess={fetchStudents}
      />
    </motion.div>
  );
}
