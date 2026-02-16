import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getCourseById } from '../../services/courseService';
import { getLessonsByCourseId } from '../../services/lessonService';
import { getCourseProgress } from '../../services/progressService';
import Button from '../../components/Button';
import { PlayCircle, CheckCircle, Circle } from 'lucide-react';
import ProgressBar from '../../components/ProgressBar';

const CourseDetails = () => {
    const { courseId } = useParams();
    const [course, setCourse] = useState(null);
    const [lessons, setLessons] = useState([]);
    const [completedLessonIds, setCompletedLessonIds] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            try {
                const [courseData, lessonsData, progressData] = await Promise.all([
                    getCourseById(courseId),
                    getLessonsByCourseId(courseId),
                    getCourseProgress(courseId)
                ]);
                setCourse(courseData);
                setLessons(lessonsData);
                setCompletedLessonIds(progressData);
            } catch (error) {
                console.error("Error loading course details", error);
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, [courseId]);

    if (loading) return <div className="p-4">Loading course details...</div>;
    if (!course) return <div className="p-4">Course not found</div>;

    const progressPercentage = lessons.length > 0
        ? Math.round((completedLessonIds.length / lessons.length) * 100)
        : 0;

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            {/* Header */}
            <div className="bg-white rounded-xl shadow-sm p-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">{course.title}</h1>
                <p className="text-gray-600 mb-6">{course.description}</p>

                <div className="flex items-center gap-4 mb-6">
                    <span className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full">{course.instructor?.username}</span>
                    <span className="text-sm text-gray-500">{lessons.length} Lessons</span>
                </div>

                <div className="max-w-md">
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                        <span>Progress</span>
                        <span>{progressPercentage}%</span>
                    </div>
                    <ProgressBar progress={progressPercentage} />
                </div>
            </div>

            {/* Lesson List */}
            <div className="bg-white rounded-xl shadow-sm p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Course Content</h2>
                <div className="space-y-4">
                    {lessons.map((lesson, index) => {
                        const isCompleted = completedLessonIds.includes(lesson.id);
                        return (
                            <div key={lesson.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                                <div className="flex items-center gap-4">
                                    <div className="text-gray-400">
                                        {isCompleted ? (
                                            <CheckCircle className="text-green-500" size={24} />
                                        ) : (
                                            <Circle size={24} />
                                        )}
                                    </div>
                                    <div>
                                        <h3 className="font-medium text-gray-900">{index + 1}. {lesson.title}</h3>
                                        <p className="text-sm text-gray-500">Lesson {index + 1}</p>
                                    </div>
                                </div>

                                <Link to={`/student/courses/${courseId}/lessons/${lesson.id}`}>
                                    <Button variant={isCompleted ? "outline" : "primary"} className="text-sm">
                                        {isCompleted ? 'Rewatch' : 'Play'}
                                    </Button>
                                </Link>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default CourseDetails;
