import { useState } from 'react';
import { Link } from 'react-router-dom';

const Login = () => {
  /* =========================
     STATES
  ========================= */

  const [formData, setFormData] =
    useState({
      email: '',
      password: '',
      remember: false,
    });

  const [errors, setErrors] =
    useState({});

  /* =========================
     HANDLE INPUT
  ========================= */

  const handleChange = (e) => {
    const {
      name,
      value,
      type,
      checked,
    } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]:
        type === 'checkbox'
          ? checked
          : value,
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
        'Enter a valid email';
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
      'Login Data:',
      formData
    );

    setFormData({
      email: '',
      password: '',
      remember: false,
    });
  };

  return (
    <main className="auth-page">
      <div className="auth-container">
        {/* Left Content */}

        <section className="auth-content">
          <span className="auth-label">
            SHOPVERSE
          </span>

          <h1>
            Welcome Back To Your
            Shopping Universe
          </h1>

          <p>
            Sign in to manage your
            orders, wishlist,
            recently viewed items,
            and personalized
            shopping experience.
          </p>

          <div className="auth-features">
            <div>
              ✔ Secure Login
            </div>

            <div>
              ✔ Fast Checkout
            </div>

            <div>
              ✔ Wishlist Sync
            </div>
          </div>
        </section>

        {/* Form */}

        <section className="auth-card">
          <div className="auth-card-header">
            <h2>Login</h2>

            <p>
              Access your ShopVerse
              account
            </p>
          </div>

          <form
            onSubmit={
              handleSubmit
            }
            className="auth-form"
          >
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
                placeholder="Enter your password"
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

            {/* Options */}

            <div className="auth-options">
              <label className="remember-me">
                <input
                  type="checkbox"
                  name="remember"
                  checked={
                    formData.remember
                  }
                  onChange={
                    handleChange
                  }
                />

                Remember Me
              </label>

              <button
                type="button"
                className="forgot-password"
              >
                Forgot Password?
              </button>
            </div>

            {/* Button */}

            <button
              type="submit"
              className="auth-submit-btn"
            >
              Sign In
            </button>
          </form>

          {/* Divider */}

          <div className="auth-divider">
            <span>OR</span>
          </div>

          {/* Social Buttons */}

          <div className="social-login">
            <button className="social-btn">
              Google
            </button>

            <button className="social-btn">
              Facebook
            </button>
          </div>

          {/* Register */}

          <p className="auth-switch">
            Don&apos;t have an
            account?{' '}
            <Link to="/register">
              Create Account
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
};

export default Login;