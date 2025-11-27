import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';

const StudentPage = () => {
    const { user } = useAuth();
    const [courses, setCourses] = useState([]);
    const [assignments, setAssignments] = useState([]);
    const [activeTab, setActiveTab] = useState('courses');

    useEffect(() => {
        fetchCourses();
        fetchAssignments();
    }, []);

    const fetchCourses = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/student/courses');
            setCourses(res.data);
        } catch (error) {
            console.error('Error fetching courses', error);
        }
    };

    const fetchAssignments = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/student/assignments');
            setAssignments(res.data);
        } catch (error) {
            console.error('Error fetching assignments', error);
        }
    };

    const handleSubmitAssignment = async (id) => {
        try {
            await axios.post(`http://localhost:5000/api/student/assignments/${id}/submit`, {
                content: 'Sample submission content'
            });
            alert('Assignment submitted successfully!');
            fetchAssignments();
        } catch (error) {
            alert('Failed to submit assignment');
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
                        <h1 className="text-3xl font-semibold text-gray-800 mb-6">Student Dashboard</h1>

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
                                Assignments
                            </button>
                        </div>

                        {activeTab === 'courses' && (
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
                                            <div className="bg-green-100 text-green-800 p-2 rounded-lg">
                                                🎓
                                            </div>
                                        </div>
                                        <p className="text-gray-600 mb-4 h-12 overflow-hidden">{course.description || 'No description provided.'}</p>
                                        <div className="border-t pt-4">
                                            <button className="w-full bg-indigo-50 text-indigo-700 py-2 rounded-lg font-medium hover:bg-indigo-100 transition-colors">
                                                Go to Course
                                            </button>
                                        </div>
                                    </div>
                                ))}
                                {courses.length === 0 && (
                                    <div className="col-span-full text-center py-12 bg-white rounded-xl border-2 border-dashed border-gray-300">
                                        <p className="text-gray-500 text-lg">You are not enrolled in any courses yet.</p>
                                    </div>
                                )}
                            </div>
                        )}

                        {activeTab === 'assignments' && (
                            <div className="space-y-4">
                                {assignments.map((assignment) => (
                                    <div key={assignment.id} className="bg-white shadow-lg rounded-xl p-6 flex justify-between items-center hover:shadow-xl transition-shadow">
                                        <div>
                                            <h3 className="text-lg font-bold text-gray-800">{assignment.title}</h3>
                                            <p className="text-sm text-gray-500 mb-1">Course: <span className="font-medium text-indigo-600">{assignment.Course?.name}</span></p>
                                            <p className="text-gray-600 mb-2">{assignment.description}</p>
                                            <div className="flex items-center text-sm text-gray-500">
                                                <span className="mr-4">📅 Due: {new Date(assignment.due_date).toLocaleDateString()}</span>
                                                <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${assignment.status === 'submitted' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                                    {assignment.status || 'Pending'}
                                                </span>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => handleSubmitAssignment(assignment.id)}
                                            className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium shadow-md"
                                        >
                                            Submit
                                        </button>
                                    </div>
                                ))}
                                {assignments.length === 0 && (
                                    <div className="text-center py-12 bg-white rounded-xl border-2 border-dashed border-gray-300">
                                        <p className="text-gray-500 text-lg">No assignments due! 🎉</p>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default StudentPage;
