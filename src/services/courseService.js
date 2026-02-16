import api from './api';

export const getCourses = async () => {
    return await api('/courses');
};

export const getCourseById = async (id) => {
    return await api(`/courses/${id}`);
};

// For now, return all courses as "enrolled" for the demo
export const getEnrolledCourses = async () => {
    return await api('/courses');
};

export const createCourse = async (courseData) => {
    return await api('/courses', {
        method: 'POST',
        body: JSON.stringify(courseData),
    });
};

export const updateCourse = async (id, courseData) => {
    return await api(`/courses/${id}`, {
        method: 'PUT',
        body: JSON.stringify(courseData),
    });
};

export const deleteCourse = async (id) => {
    return await api(`/courses/${id}`, {
        method: 'DELETE',
    });
};
