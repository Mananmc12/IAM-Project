import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';

const FacultyPage = () => {
    const { user } = useAuth();
    const [courses, setCourses] = useState([]);
    const [activeTab, setActiveTab] = useState('courses');
    const [newCourse, setNewCourse] = useState({ name: '', code: '', description: '' });
    const [newAssignment, setNewAssignment] = useState({ title: '', description: '', due_date: '', course_id: '' });

    useEffect(() => {
        fetchCourses();
    }, []);

    const fetchCourses = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/faculty/courses');
            setCourses(res.data);
        } catch (error) {
            console.error('Error fetching courses', error);
        }
    };

    const handleCreateCourse = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/faculty/courses', newCourse);
            alert('Course created successfully');
            setNewCourse({ name: '', code: '', description: '' });
            fetchCourses();
        } catch (error) {
            alert('Failed to create course');
            console.error(error);
        }
    };

    const handleCreateAssignment = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/faculty/assignments', newAssignment);
            alert('Assignment created successfully');
            setNewAssignment({ title: '', description: '', due_date: '', course_id: '' });
            fetchCourses(); // Refresh to show new assignment count
        } catch (error) {
            alert('Failed to create assignment');
            console.error(error);
        }
    };

    return (
        <div className="flex h-screen bg-gray-100">
            <Sidebar />
            <div className="flex-1 flex flex-col overflow-hidden">
                <Navbar />
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-200 p-6">
                    <div className="container mx-auto">
                        <h1 className="text-3xl font-semibold text-gray-800 mb-6">Faculty Dashboard</h1>

                        <div className="mb-6 flex space-x-4">
                            <button
                                className={`px-6 py-2 rounded-lg font-medium transition-colors ${activeTab === 'courses' ? 'bg-indigo-600 text-white shadow-lg' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
                                onClick={() => setActiveTab('courses')}
                            >
                                My Courses
                            </button>
                            <button
                                className={`px-6 py-2 rounded-lg font-medium transition-colors ${activeTab === 'assignments' ? 'bg-indigo-600 text-white shadow-lg' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
                                onClick={() => setActiveTab('assignments')}
                            >
                                Add Assignment
                            </button>
                        </div>

                        {activeTab === 'courses' && (
                            <div className="space-y-6">
                                {/* Create Course Form */}
                                <div className="bg-white shadow-lg rounded-xl p-6">
                                    <h3 className="text-xl font-bold mb-4 text-gray-800">Create New Course</h3>
                                    <form onSubmit={handleCreateCourse} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Course Name</label>
                                            <input
                                                type="text"
                                                value={newCourse.name}
                                                onChange={(e) => setNewCourse({ ...newCourse, name: e.target.value })}
                                                className="w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border"
                                                required
                                                placeholder="Intro to Security"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Course Code</label>
                                            <input
                                                type="text"
                                                value={newCourse.code}
                                                onChange={(e) => setNewCourse({ ...newCourse, code: e.target.value })}
                                                className="w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border"
                                                required
                                                placeholder="SEC101"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                                            <input
                                                type="text"
                                                value={newCourse.description}
                                                onChange={(e) => setNewCourse({ ...newCourse, description: e.target.value })}
                                                className="w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border"
                                                placeholder="Course description..."
                                            />
                                        </div>
                                        <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors font-medium shadow-md">
                                            Create Course
                                        </button>
                                    </form>
                                </div>

                                {/* Course List */}
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {courses.map((course) => (
                                        <div key={course.id} className="bg-white shadow-lg rounded-xl p-6 hover:shadow-xl transition-shadow border border-gray-100">
                                            <div className="flex justify-between items-start mb-4">
                                                <div>
                                                    <h3 className="text-xl font-bold text-gray-800">{course.name}</h3>
                                                    <span className="inline-block bg-indigo-100 text-indigo-800 text-xs px-2 py-1 rounded-full font-semibold mt-1">
                                                        {course.code}
                                                    </span>
                                                </div>
                                                <div className="bg-blue-100 text-blue-800 p-2 rounded-lg">
                                                    📚
                                                </div>
                                            </div>
                                            <p className="text-gray-600 mb-4 h-12 overflow-hidden">{course.description || 'No description provided.'}</p>
                                            <div className="border-t pt-4 flex justify-between items-center text-sm text-gray-500">
                                                <span>Assignments: {course.Assignments?.length || 0}</span>
                                                <button className="text-indigo-600 hover:text-indigo-800 font-medium">View Details →</button>
                                            </div>
                                        </div>
                                    ))}
                                    {courses.length === 0 && (
                                        <div className="col-span-full text-center py-12 bg-white rounded-xl border-2 border-dashed border-gray-300">
                                            <p className="text-gray-500 text-lg">No courses created yet. Start by creating one above!</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {activeTab === 'assignments' && (
                            <div className="bg-white shadow-lg rounded-xl p-6 max-w-2xl mx-auto">
                                <h3 className="text-xl font-bold mb-6 text-gray-800">Create New Assignment</h3>
                                <form onSubmit={handleCreateAssignment} className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Select Course</label>
                                        <select
                                            value={newAssignment.course_id}
                                            onChange={(e) => setNewAssignment({ ...newAssignment, course_id: e.target.value })}
                                            className="w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border"
                                            required
                                        >
                                            <option value="">Select a course...</option>
                                            {courses.map(course => (
                                                <option key={course.id} value={course.id}>{course.name} ({course.code})</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Assignment Title</label>
                                        <input
                                            type="text"
                                            value={newAssignment.title}
                                            onChange={(e) => setNewAssignment({ ...newAssignment, title: e.target.value })}
                                            className="w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border"
                                            required
                                            placeholder="Midterm Project"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                                        <textarea
                                            value={newAssignment.description}
                                            onChange={(e) => setNewAssignment({ ...newAssignment, description: e.target.value })}
                                            className="w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border h-32"
                                            placeholder="Assignment details..."
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
                                        <input
                                            type="date"
                                            value={newAssignment.due_date}
                                            onChange={(e) => setNewAssignment({ ...newAssignment, due_date: e.target.value })}
                                            className="w-full rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 p-2 border"
                                            required
                                        />
                                    </div>
                                    <button type="submit" className="w-full bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors font-medium shadow-md mt-4">
                                        Publish Assignment
                                    </button>
                                </form>
                            </div>
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default FacultyPage;
