import { useState, useEffect, useMemo } from 'react';
import { Plus, Moon, Sun, Users, Filter, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import SearchBar from './components/SearchBar';
import EmployeeList from './components/EmployeeList';
import EmployeeForm from './components/EmployeeForm';
import { INITIAL_EMPLOYEES, DEPARTMENTS } from './data/employees';
import type { Employee } from './data/employees';
import './App.css';

const STORAGE_KEY = 'employee-directory-data';
const THEME_KEY = 'employee-directory-theme';

function App() {
  const [employees, setEmployees] = useState<Employee[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch {
          return INITIAL_EMPLOYEES;
        }
      }
    }
    return INITIAL_EMPLOYEES;
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(THEME_KEY);
      return saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
  }, [employees]);

  useEffect(() => {
    localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const matchesSearch = employee.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesDepartment = selectedDepartment === 'All' || employee.department === selectedDepartment;
      return matchesSearch && matchesDepartment;
    });
  }, [employees, searchQuery, selectedDepartment]);

  const departmentCounts = useMemo(() => {
    const counts: Record<string, number> = { All: employees.length };
    employees.forEach((emp) => {
      counts[emp.department] = (counts[emp.department] || 0) + 1;
    });
    return counts;
  }, [employees]);

  const handleAddEmployee = (employeeData: Omit<Employee, 'id'>) => {
    const newId = employees.length > 0 ? Math.max(...employees.map((e) => e.id)) + 1 : 1;
    setEmployees((prev) => [...prev, { ...employeeData, id: newId }]);
  };

  const handleEditEmployee = (employeeData: Omit<Employee, 'id'>) => {
    if (!editingEmployee) return;
    setEmployees((prev) =>
      prev.map((emp) => (emp.id === editingEmployee.id ? { ...employeeData, id: editingEmployee.id } : emp))
    );
    setEditingEmployee(null);
  };

  const handleDelete = (id: number) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      setEmployees((prev) => prev.filter((emp) => emp.id !== id));
    }
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to remove all employees?')) {
      setEmployees([]);
    }
  };

  const openAddForm = () => {
    setEditingEmployee(null);
    setIsFormOpen(true);
  };

  const openEditForm = (employee: Employee) => {
    setEditingEmployee(employee);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setIsFormOpen(false);
    setEditingEmployee(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      <header className="sticky top-0 z-30 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-indigo-600 text-white">
                <Users size={22} />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900 dark:text-white">Employee Directory</h1>
                <p className="hidden sm:block text-xs text-slate-500 dark:text-slate-400">
                  Manage your team members
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={() => setIsDark(!isDark)}
                className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                aria-label="Toggle theme"
              >
                {isDark ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <button
                onClick={openAddForm}
                className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium shadow-lg shadow-indigo-500/20 transition-all hover:shadow-indigo-500/30"
              >
                <Plus size={20} />
                Add Employee
              </button>
              <button
                onClick={openAddForm}
                className="sm:hidden p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-500/20 transition-colors"
                aria-label="Add employee"
              >
                <Plus size={20} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-4">
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
          </div>
          <div className="lg:col-span-8">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 shrink-0">
                <Filter size={18} />
                <span className="text-sm font-medium">Filter:</span>
              </div>
              {DEPARTMENTS.map((dept) => (
                <button
                  key={dept}
                  onClick={() => setSelectedDepartment(dept)}
                  className={`shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all border ${
                    selectedDepartment === dept
                      ? 'bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-500/20'
                      : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-indigo-300 dark:hover:border-indigo-700 hover:text-indigo-600 dark:hover:text-indigo-400'
                  }`}
                >
                  {dept}
                  <span
                    className={`ml-2 text-xs px-1.5 py-0.5 rounded-full ${
                      selectedDepartment === dept
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {departmentCounts[dept] || 0}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              {selectedDepartment === 'All' ? 'All Employees' : `${selectedDepartment} Team`}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {filteredEmployees.length} {filteredEmployees.length === 1 ? 'employee' : 'employees'} found
              {searchQuery && ` for "${searchQuery}"`}
            </p>
          </div>
          {employees.length > 0 && (
            <button
              onClick={handleClearAll}
              className="self-start sm:self-auto flex items-center gap-2 px-4 py-2 rounded-xl text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/20 font-medium transition-colors"
            >
              <Trash2 size={18} />
              Clear All
            </button>
          )}
        </div>

        <EmployeeList employees={filteredEmployees} onDelete={handleDelete} onEdit={openEditForm} />
      </main>

      <AnimatePresence>
        {isFormOpen && (
          <EmployeeForm
            isOpen={isFormOpen}
            onClose={closeForm}
            onSubmit={editingEmployee ? handleEditEmployee : handleAddEmployee}
            editingEmployee={editingEmployee}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
