import jwt from "jsonwebtoken";

export const generateToken = (user_id) => {
    const token = jwt.sign({userId : user_id}, process.env.SECRET_KEY);
    return token;
}