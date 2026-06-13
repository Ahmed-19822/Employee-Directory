import { useState } from 'react';
import { Mail, Phone, Calendar, Building2, Pencil, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Employee } from '../data/employees';

interface EmployeeCardProps {
  employee: Employee;
  onDelete: (id: number) => void;
  onEdit: (employee: Employee) => void;
}

export default function EmployeeCard({ employee, onDelete, onEdit }: EmployeeCardProps) {
  const [expanded, setExpanded] = useState(false);

  const departmentColors: Record<string, string> = {
    Engineering: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
    Marketing: 'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300',
    Sales: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300',
    HR: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',
    Design: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
    Product: 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300',
    Finance: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-300',
    Operations: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300',
    'Customer Support': 'bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300',
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -4 }}
      className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-lg transition-shadow overflow-hidden"
    >
      <div className="p-5">
        <div className="flex items-start gap-4">
          <div className="relative shrink-0">
            <img
              src={employee.profilePicture}
              alt={employee.name}
              className="w-16 h-16 rounded-full object-cover ring-2 ring-slate-100 dark:ring-slate-700"
              loading="lazy"
              onError={(e) => {
                (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(employee.name)}&background=4F46E5&color=fff`;
              }}
            />
            <span
              className={`absolute -bottom-1 -right-1 px-2 py-0.5 text-[10px] font-semibold rounded-full border-2 border-white dark:border-slate-800 ${departmentColors[employee.department] || 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300'}`}
            >
              {employee.department.slice(0, 3).toUpperCase()}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-slate-900 dark:text-white truncate">{employee.name}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 truncate">{employee.role}</p>
            <span
              className={`inline-flex mt-2 px-2.5 py-0.5 rounded-full text-xs font-medium ${departmentColors[employee.department] || 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300'}`}
            >
              {employee.department}
            </span>
          </div>
        </div>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-700 space-y-2.5">
                <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                  <Mail size={16} className="text-slate-400" />
                  <span className="truncate">{employee.email}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                  <Phone size={16} className="text-slate-400" />
                  <span>{employee.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                  <Calendar size={16} className="text-slate-400" />
                  <span>Joined {new Date(employee.joinDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                  <Building2 size={16} className="text-slate-400" />
                  <span>ID: #{employee.id.toString().padStart(4, '0')}</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex items-center justify-between mt-5 pt-4 border-t border-slate-100 dark:border-slate-700">
          <button
            onClick={() => setExpanded(!expanded)}
            className="flex items-center gap-1 text-sm font-medium text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors"
          >
            {expanded ? (
              <>
                Less info <ChevronUp size={16} />
              </>
            ) : (
              <>
                More info <ChevronDown size={16} />
              </>
            )}
          </button>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onEdit(employee)}
              className="p-2 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 dark:text-slate-400 dark:hover:text-indigo-400 dark:hover:bg-indigo-900/20 transition-colors"
              aria-label="Edit employee"
            >
              <Pencil size={18} />
            </button>
            <button
              onClick={() => onDelete(employee.id)}
              className="p-2 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 dark:text-slate-400 dark:hover:text-rose-400 dark:hover:bg-rose-900/20 transition-colors"
              aria-label="Delete employee"
            >
              <Trash2 size={18} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
