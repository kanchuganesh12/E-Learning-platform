import api from './api';

export const getLessonsByCourseId = async (courseId) => {
    return await api(`/lessons/course/${courseId}`);
};

export const createLesson = async (lessonData) => {
    return await api('/lessons', {
        method: 'POST',
        body: JSON.stringify(lessonData),
    });
};

export const updateLesson = async (id, lessonData) => {
    return await api(`/lessons/${id}`, {
        method: 'PUT',
        body: JSON.stringify(lessonData),
    });
};

export const deleteLesson = async (id) => {
    return await api(`/lessons/${id}`, {
        method: 'DELETE',
    });
};

export const getLessonById = async (courseId, lessonId) => {
    return await api(`/lessons/${lessonId}`);
};


