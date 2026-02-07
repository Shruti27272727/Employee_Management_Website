import { get, post, del } from "../components/WrapperUsers";
import { encryptPassword } from "../components/EncryptionHelper";

// GET all users
export const fetchUsers = () => get("/users/GetUsers");

// GET single user by ID
export const fetchUserById = (id) => get(`/users/GetUser/${id}`);

// CREATE or UPDATE user
export const createUser = (data) => post("/users/CreateUser", data);

// DELETE user
export const deleteUser = (id) => del(`/users/DeleteUser/${id}`);


export const fetchHobbies = async () => {
  return await get("/Users/GetHobbies");
};

// services/userApi.js
export const updateUser = async (id, data) => {
  const response = await request.put(`/Users/${id}`, data);
  return response.data;
};

export const loginUser = async (email, password) => {
  const encryptedPassword = encryptPassword(password); // hash it
  return await post("/users/login", { email, password: encryptedPassword });
};