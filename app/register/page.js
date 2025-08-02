'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'Security Guard',
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (data.success) {
        setMessage('Registration successful! Redirecting to login...');
        localStorage.setItem('token', data.token);
        setTimeout(() => router.push('/login'), 2000);
      } else {
        setError(data.message || 'Registration failed');
      }
    } catch (err) {
      setError('Server error during registration');
    }
  };

  return (
    <>
      <div className="container">
        <div className="card">
          <h2 className="title">Register</h2>
          <form onSubmit={handleSubmit} className="form">
            <div className="formGroup">
              <label htmlFor="name" className="label">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="input"
              />
            </div>
            <div className="formGroup">
              <label htmlFor="email" className="label">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="input"
              />
            </div>
            <div className="formGroup">
              <label htmlFor="password" className="label">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                className="input"
              />
            </div>
            <div className="formGroup">
              <label htmlFor="role" className="label">Role</label>
              <select
                id="role"
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="input"
              >
                <option value="Security Guard">Security Guard</option>
                <option value="Admin">Admin</option>
                <option value="Supervisor">Supervisor</option>
              </select>
            </div>
            <button type="submit" className="btn">Register</button>
          </form>
          {message && <p className="message success">{message}</p>}
          {error && <p className="message error">{error}</p>}
        </div>
      </div>
      <style jsx>{`
        :global(:root) {
          --primary-blue: #1e3a8a;
          --secondary-teal: #2dd4bf;
          --background-gray: #f3f4f6;
          --text-light: #6b7280;
          --white: #ffffff;
          --error-red: #ef4444;
          --success-green: #10b981;
        }

        .container {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
          padding: 1rem;
          background: linear-gradient(135deg, var(--background-gray) 0%, var(--white) 100%);
        }

        .card {
          background: var(--white);
          padding: 2.5rem;
          border-radius: 12px;
          box-shadow: 0 6px 12px rgba(0, 0, 0, 0.1);
          width: 100%;
          max-width: 500px;
          animation: fade-in 0.6s ease-out;
        }

        .title {
          text-align: center;
          margin-bottom: 2rem;
          color: var(--primary-blue);
          font-size: 1.8rem;
          font-weight: 600;
        }

        .form {
          display: grid;
          gap: 1.5rem;
        }

        .formGroup {
          display: flex;
          flex-direction: column;
        }

        .label {
          font-size: 0.9rem;
          font-weight: 500;
          color: var(--primary-blue);
          margin-bottom: 0.5rem;
        }

        .input {
          padding: 0.75rem;
          border: 1px solid var(--text-light);
          border-radius: 6px;
          font-size: 1rem;
          color: var(--text-light);
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
        }

        .input:focus {
          outline: none;
          border-color: var(--primary-blue);
          box-shadow: 0 0 0 3px rgba(30, 58, 138, 0.2);
        }

        .btn {
          background-color: var(--primary-blue);
          color: var(--white);
          padding: 0.75rem;
          border: none;
          border-radius: 6px;
          font-size: 1rem;
          font-weight: 500;
          cursor: pointer;
          transition: background-color 0.3s ease, transform 0.2s ease;
        }

        .btn:hover {
          background-color: var(--secondary-teal);
          transform: translateY(-2px);
        }

        .btn:active {
          transform: translateY(0);
        }

        .message {
          text-align: center;
          font-size: 0.9rem;
          margin-top: 1rem;
        }

        .error {
          color: var(--error-red);
        }

        .success {
          color: var(--success-green);
        }

        @keyframes fade-in {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @media (max-width: 600px) {
          .card {
            padding: 1.5rem;
          }

          .title {
            font-size: 1.5rem;
          }

          .input {
            font-size: 0.9rem;
          }

          .btn {
            font-size: 0.9rem;
            padding: 0.65rem;
          }
        }
      `}</style>
    </>
  );
}