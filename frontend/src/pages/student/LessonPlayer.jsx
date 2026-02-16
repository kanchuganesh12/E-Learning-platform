import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getLessonById } from '../../services/lessonService';
import { markLessonComplete } from '../../services/progressService';
import Button from '../../components/Button';
import { ArrowLeft, CheckCircle } from 'lucide-react';

const LessonPlayer = () => {
    const { courseId, lessonId } = useParams();
    const navigate = useNavigate();
    const [lesson, setLesson] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadLesson = async () => {
            try {
                const data = await getLessonById(courseId, lessonId); // courseId not used in backend version of this api but keeping for signature compatibility
                setLesson(data);
            } catch (error) {
                console.error("Error loading lesson", error);
            } finally {
                setLoading(false);
            }
        };
        loadLesson();
    }, [courseId, lessonId]);

    const handleComplete = async () => {
        await markLessonComplete(lessonId);
        // Ideally trigger a context update or refetch
        navigate(`/student/courses/${courseId}`);
    };

    if (loading) return <div className="p-4">Loading lesson...</div>;
    if (!lesson) return <div className="p-4">Lesson not found</div>;

    return (
        <div className="max-w-4xl mx-auto">
            <Button variant="outline" onClick={() => navigate(-1)} className="mb-6">
                <ArrowLeft size={16} className="inline mr-2" />
                Back to Course
            </Button>

            <div className="bg-black aspect-video rounded-xl overflow-hidden mb-6 shadow-xl">
                {lesson.videoUrl?.endsWith('.mp4') || lesson.videoUrl?.startsWith('/') ? (
                    <video
                        width="100%"
                        height="100%"
                        controls
                        src={lesson.videoUrl.startsWith('http') ? lesson.videoUrl : `${lesson.videoUrl}`}
                        className="w-full h-full"
                    >
                        Your browser does not support the video tag.
                    </video>
                ) : (
                    <iframe
                        width="100%"
                        height="100%"
                        src={lesson.videoUrl}
                        title={lesson.title}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    ></iframe>
                )}
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">{lesson.title}</h1>
                    <p className="text-gray-500 mt-1">Duration: {lesson.duration}</p>
                </div>

                <Button variant="primary" onClick={handleComplete} className="flex items-center bg-green-600 hover:bg-green-700">
                    <CheckCircle className="mr-2" size={18} />
                    Mark as Complete
                </Button>
            </div>
        </div>
    );
};

export default LessonPlayer;
