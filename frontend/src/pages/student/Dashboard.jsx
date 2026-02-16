import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getEnrolledCourses, getCourseById } from '../../services/courseService';
import { getLessonsByCourseId } from '../../services/lessonService';
import { getCourseProgress } from '../../services/progressService';
import CourseCard from '../../components/CourseCard';

const Dashboard = () => {
    const { user } = useAuth();
    const [coursesData, setCoursesData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const enrolledCourses = await getEnrolledCourses();

                // For each course, fetch lessons count and progress to calculate %
                const detailedCourses = await Promise.all(
                    enrolledCourses.map(async (course) => {
                        try {
                            const [lessons, completedIds] = await Promise.all([
                                getLessonsByCourseId(course.id),
                                getCourseProgress(course.id)
                            ]);
                            return {
                                ...course,
                                lessonsCount: lessons.length,
                                progress: lessons.length > 0
                                    ? Math.round((completedIds.length / lessons.length) * 100)
                                    : 0
                            };
                        } catch (err) {
                            console.error(`Failed to fetch details for course ${course.id}`, err);
                            return { ...course, lessonsCount: 0, progress: 0 };
                        }
                    })
                );

                setCoursesData(detailedCourses);
            } catch (error) {
                console.error("Failed to fetch dashboard data", error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    if (loading) {
        return <div className="p-4">Loading dashboard...</div>;
    }

    return (
        <div className="space-y-6">
            <header className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">Welcome back, {user?.username}!</h1>
                <p className="text-gray-600">Pick up where you left off</p>
            </header>

            <section>
                <h2 className="text-xl font-semibold text-gray-800 mb-4">My Courses</h2>
                <div className="grid gap-6">
                    {coursesData.map(course => (
                        <CourseCard key={course.id} course={course} progress={course.progress} />
                    ))}
                    {coursesData.length === 0 && (
                        <p className="text-gray-500">You are not enrolled in any courses yet.</p>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Dashboard;
