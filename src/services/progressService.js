import api from './api';

export const markLessonComplete = async (lessonId) => {
    return await api(`/progress/${lessonId}/complete`, {
        method: 'POST',
    });
};

export const getCourseProgress = async (courseId) => {
    return await api(`/progress/course/${courseId}`);
};
