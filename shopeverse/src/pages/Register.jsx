import { useState } from 'react';

import { Link } from 'react-router-dom';

const Register = () => {
  /* =========================
     STATES
  ========================= */

  const [formData, setFormData] =
    useState({
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    });

  const [errors, setErrors] =
    useState({});

  /* =========================
     INPUT CHANGE
  ========================= */

  const handleChange = (e) => {
    const { name, value } =
      e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  /* =========================
     VALIDATION
  ========================= */

  const validateForm = () => {
    const validationErrors = {};

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
      !formData.name.trim()
    ) {
      validationErrors.name =
        'Full name is required';
    }

    if (
      !formData.email.trim()
    ) {
      validationErrors.email =
        'Email is required';
    } else if (
      !emailRegex.test(
        formData.email
      )
    ) {
      validationErrors.email =
        'Invalid email address';
    }

    if (
      !formData.password.trim()
    ) {
      validationErrors.password =
        'Password is required';
    } else if (
      formData.password.length <
      6
    ) {
      validationErrors.password =
        'Password must be at least 6 characters';
    }

    if (
      !formData.confirmPassword.trim()
    ) {
      validationErrors.confirmPassword =
        'Please confirm password';
    } else if (
      formData.confirmPassword !==
      formData.password
    ) {
      validationErrors.confirmPassword =
        'Passwords do not match';
    }

    setErrors(validationErrors);

    return (
      Object.keys(
        validationErrors
      ).length === 0
    );
  };

  /* =========================
     SUBMIT
  ========================= */

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    console.log(
      'Register Data:',
      formData
    );

    setFormData({
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    });
  };

  return (
    <main className="auth-page">
      <div className="auth-container">
        {/* Left Side */}

        <section className="auth-content">
          <span className="auth-label">
            JOIN SHOPVERSE
          </span>

          <h1>
            Create Your Premium
            Shopping Account
          </h1>

          <p>
            Discover exclusive
            products, personalized
            recommendations, and
            seamless shopping
            experiences.
          </p>

          <div className="auth-features">
            <div>
              ✔ Exclusive Offers
            </div>

            <div>
              ✔ Smart Wishlist
            </div>

            <div>
              ✔ Order Tracking
            </div>
          </div>
        </section>

        {/* Form */}

        <section className="auth-card">
          <div className="auth-card-header">
            <h2>Create Account</h2>

            <p>
              Start your ShopVerse
              journey today
            </p>
          </div>

          <form
            className="auth-form"
            onSubmit={
              handleSubmit
            }
          >
            {/* Name */}

            <div className="form-group">
              <label>
                Full Name
              </label>

              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={
                  formData.name
                }
                onChange={
                  handleChange
                }
              />

              {errors.name && (
                <span className="error-text">
                  {errors.name}
                </span>
              )}
            </div>

            {/* Email */}

            <div className="form-group">
              <label>
                Email Address
              </label>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={
                  formData.email
                }
                onChange={
                  handleChange
                }
              />

              {errors.email && (
                <span className="error-text">
                  {errors.email}
                </span>
              )}
            </div>

            {/* Password */}

            <div className="form-group">
              <label>
                Password
              </label>

              <input
                type="password"
                name="password"
                placeholder="Create password"
                value={
                  formData.password
                }
                onChange={
                  handleChange
                }
              />

              {errors.password && (
                <span className="error-text">
                  {
                    errors.password
                  }
                </span>
              )}
            </div>

            {/* Confirm */}

            <div className="form-group">
              <label>
                Confirm Password
              </label>

              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm password"
                value={
                  formData.confirmPassword
                }
                onChange={
                  handleChange
                }
              />

              {errors.confirmPassword && (
                <span className="error-text">
                  {
                    errors.confirmPassword
                  }
                </span>
              )}
            </div>

            {/* Button */}

            <button
              type="submit"
              className="auth-submit-btn"
            >
              Create Account
            </button>
          </form>

          {/* Login */}

          <p className="auth-switch">
            Already have an account?{' '}
            <Link to="/login">
              Sign In
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
};

export default Register;