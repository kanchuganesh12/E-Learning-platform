import React from 'react';
import { Link } from 'react-router-dom';
import ProgressBar from './ProgressBar';
import { PlayCircle } from 'lucide-react';
import Button from './Button';

const CourseCard = ({ course, showProgress = true, progress = 0 }) => {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
            <div className="md:flex">
                <div className="md:flex-shrink-0">
                    <img
                        className="h-48 w-full object-cover md:w-48"
                        src={course.imageUrl || 'https://placehold.co/600x400/2563eb/white?text=Course'}
                        alt={course.title}
                    />
                </div>
                <div className="p-8 w-full flex flex-col justify-between">
                    <div>
                        <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold">{course.instructor?.username || 'Instructor'}</div>
                        <Link to={`/student/courses/${course.id}`} className="block mt-1 text-lg leading-tight font-medium text-black hover:underline">
                            {course.title}
                        </Link>
                        <p className="mt-2 text-gray-500 line-clamp-2">{course.description}</p>
                    </div>

                    <div className="mt-4">
                        {showProgress && (
                            <div className="mb-4">
                                <div className="flex justify-between text-sm text-gray-600 mb-1">
                                    <span>Progress</span>
                                    <span>{progress}%</span>
                                </div>
                                <ProgressBar progress={progress} />
                            </div>
                        )}
                        <div className="flex items-center justify-between mt-4">
                            <span className="text-sm text-gray-500">View Details</span>
                            <Link to={`/student/courses/${course.id}`}>
                                <Button className="text-sm">
                                    {progress > 0 ? 'Continue' : 'Start Course'}
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseCard;
