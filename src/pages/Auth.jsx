import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Auth = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login, signup } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            if (isLogin) {
                await login(email, password);
            } else {
                await signup(email, password);
            }
            navigate('/');
        } catch (err) {
            setError(err.message || "Failed to authenticate");
        }

        setLoading(false);
    };

    return (
        <div className="page-container">
            <Navbar />
            <div className="auth-page">
                <div className="auth-form-container">
                    <h2 className="auth-title">{isLogin ? 'Enter' : 'Join'}</h2>

                    {error && <div style={{ color: 'red', marginBottom: '1rem', fontSize: '0.85rem' }}>{error}</div>}

                    <form onSubmit={handleSubmit} className="auth-form">
                        <div className="form-group">
                            <label>Email</label>
                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                        <div className="form-group">
                            <label>Password</label>
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                        <button disabled={loading} type="submit">
                            {isLogin ? 'Sign In' : 'Sign Up'}
                        </button>
                    </form>

                    <div className="auth-toggle">
                        {isLogin ? "Need an account?" : "Already have an account?"}&nbsp;
                        <button disabled={loading} onClick={() => setIsLogin(!isLogin)} type="button">
                            {isLogin ? 'Sign up here' : 'Login here'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Auth;
