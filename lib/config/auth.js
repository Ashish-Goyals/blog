import jwt from 'jsonwebtoken';

const SECRET_KEY = process.env.JWT_SECRET;

// Generate JWT token
export const generateToken = userId => {
  return jwt.sign ({userId}, SECRET_KEY, {expiresIn: '7d'});
};

// Verify JWT token
export const verifyToken = token => {
  try {
    return jwt.verify (token, SECRET_KEY);
  } catch (error) {
    return null;
  }
};
