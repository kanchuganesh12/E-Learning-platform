import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Input from '../../components/Input';
import Button from '../../components/Button';
import { LogIn, GraduationCap, AlertCircle, User, Shield } from 'lucide-react';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const from = location.state?.from?.pathname || '/student/dashboard';

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsSubmitting(true);

        try {
            const user = await login(username, password);
            if (user.role === 'admin') {
                navigate('/admin/dashboard');
            } else {
                navigate(from, { replace: true });
            }
        } catch (err) {
            setError('Invalid username or password');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-blue-50 px-4 sm:px-6 lg:px-8">
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-400/10 blur-[120px] rounded-full animate-pulse"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-400/10 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>

            <div className="max-w-md w-full space-y-8 bg-white/70 backdrop-blur-xl border border-white/40 p-10 rounded-3xl shadow-2xl z-10">
                <div className="text-center">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-2xl shadow-xl shadow-blue-200 mb-6 transform -rotate-6">
                        <GraduationCap className="text-white w-10 h-10" />
                    </div>
                    <h2 className="text-4xl font-black text-gray-900 tracking-tight">
                        Welcome Back
                    </h2>
                    <p className="mt-3 text-gray-500 font-medium tracking-wide translate-y-1">
                        Continue your learning journey
                    </p>
                </div>

                <div className="bg-blue-50/50 border border-blue-100 rounded-2xl p-4 space-y-2">
                    <div className="flex items-start">
                        <Shield className="w-5 h-5 text-blue-600 mr-3 mt-0.5" />
                        <div className="text-xs text-blue-800 font-semibold uppercase tracking-wider">Demo Credentials</div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 pl-8">
                        <div>
                            <p className="text-[10px] text-blue-500 font-bold uppercase">Student</p>
                            <p className="text-sm font-mono text-blue-900 font-bold">student1</p>
                        </div>
                        <div>
                            <p className="text-[10px] text-blue-500 font-bold uppercase">Password</p>
                            <p className="text-sm font-mono text-blue-900 font-bold">studentpassword</p>
                        </div>
                    </div>
                </div>

                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        <div className="relative">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <Input
                                id="username"
                                type="text"
                                required
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                placeholder="Username"
                                className="pl-12 h-14 bg-gray-50/50 border-gray-200 focus:bg-white rounded-2xl"
                            />
                        </div>
                        <div className="relative">
                            <Shield className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <Input
                                id="password"
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Password"
                                className="pl-12 h-14 bg-gray-50/50 border-gray-200 focus:bg-white rounded-2xl"
                            />
                        </div>
                    </div>

                    {error && (
                        <div className="flex items-center p-4 bg-red-50 rounded-2xl border border-red-100 animate-shake">
                            <AlertCircle className="w-5 h-5 text-red-500 mr-3 flex-shrink-0" />
                            <p className="text-sm text-red-600 font-semibold">{error}</p>
                        </div>
                    )}

                    <div>
                        <Button
                            type="submit"
                            variant="primary"
                            disabled={isSubmitting}
                            className="w-full h-14 flex items-center justify-center text-lg font-bold rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-xl shadow-blue-200 hover:shadow-indigo-300 transition-all duration-300 active:scale-[0.98]"
                        >
                            {isSubmitting ? (
                                <div className="flex items-center">
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-3"></div>
                                    Signing in...
                                </div>
                            ) : (
                                <div className="flex items-center">
                                    <LogIn className="w-5 h-5 mr-3" />
                                    Sign in
                                </div>
                            )}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Login;
