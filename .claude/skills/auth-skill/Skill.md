---
name: auth-skill
description: Handle secure user authentication flows including signup, signin, password hashing, JWT tokens, and Better Auth integration.
---

# Auth Skill - Secure User Authentication

## Instructions

1. **Signup**
   - Collect user credentials (email, username, password)
   - Validate input (email format, password strength)
   - Hash passwords securely (bcrypt or Argon2)
   - Store user data safely in database
   - Return appropriate success or error messages

2. **Signin**
   - Validate user credentials
   - Compare hashed password with stored hash
   - Generate JWT token upon successful authentication
   - Return token and user info securely

3. **JWT Token Management**
   - Generate access tokens and refresh tokens
   - Set appropriate expiration times
   - Validate tokens for protected routes
   - Handle token refresh securely

4. **Better Auth Integration**
   - Connect to external authentication providers if required
   - Support social login (OAuth) if needed
   - Ensure tokens and sessions remain secure

5. **Security & Validation**
   - Sanitize all user inputs
   - Enforce password and account security rules
   - Protect against common attacks (SQL injection, XSS, CSRF)
   - Log authentication events for auditing

## Best Practices
- Never store plain text passwords
- Use strong, modern hashing algorithms
- Validate and sanitize all input
- Keep JWT secret keys secure
- Implement proper error handling without leaking sensitive info

## Example Code Structure
```python
# Signup example
def signup_user(email, password):
    hashed = hash_password(password)
    save_user_to_db(email, hashed)
    return {"message": "User created successfully"}

# Signin example
def signin_user(email, password):
    user = get_user_from_db(email)
    if verify_password(password, user.hashed):
        token = generate_jwt(user.id)
        return {"token": token}
    else:
        return {"error": "Invalid credentials"}

