
import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

import usersData from "../data/users.json";

const AuthContext = createContext();

// Read data safely from LocalStorage
const getStoredData = (key, defaultValue) => {
    try {
        const savedData = localStorage.getItem(key);
        return savedData ? JSON.parse(savedData) : defaultValue;
    } catch {
        return defaultValue;
    }
};

export function AuthProvider({ children }) {

    // Users data
    const [users, setUsers] = useState(() =>
        getStoredData("users", usersData)
    );

    // Currently logged-in user
    const [currentUser, setCurrentUser] = useState(() =>
        getStoredData("currentUser", null)
    );

    // Save users whenever the users list changes
    useEffect(() => {
        localStorage.setItem("users", JSON.stringify(users));
    }, [users]);

    // Save current user whenever login/profile changes
    useEffect(() => {
        if (currentUser) {
            localStorage.setItem(
                "currentUser",
                JSON.stringify(currentUser)
            );
        } else {
            localStorage.removeItem("currentUser");
        }
    }, [currentUser]);


    // REGISTER NEW CUSTOMER
    const register = (name, email, password) => {

        const existingUser = users.find(
            user => user.email.toLowerCase() === email.toLowerCase()
        );

        if (existingUser) {
            return {
                success: false,
                message: "Email is already registered."
            };
        }

        const newUser = {
            id: Date.now(),
            name,
            email,
            password,
            role: "customer"
        };

        const updatedUsers = [...users, newUser];

        setUsers(updatedUsers);
        setCurrentUser(newUser);

        return {
            success: true,
            message: "Registration successful!",
            user: newUser
        };
    };


    // LOGIN
    const login = (email, password) => {

        const user = users.find(
            item =>
                item.email.toLowerCase() === email.toLowerCase() &&
                item.password === password
        );

        if (!user) {
            return {
                success: false,
                message: "Invalid email or password."
            };
        }

        setCurrentUser(user);

        return {
            success: true,
            message: "Login successful!",
            user
        };
    };


    // LOGOUT
    const logout = () => {
        setCurrentUser(null);
        localStorage.removeItem("currentUser");
    };


    // UPDATE CUSTOMER PROFILE
    const updateProfile = (name, email) => {

        const existingUser = users.find(
            user =>
                user.email.toLowerCase() === email.toLowerCase() &&
                user.id !== currentUser.id
        );

        if (existingUser) {
            return {
                success: false,
                message: "This email is already used by another account."
            };
        }

        const updatedUser = {
            ...currentUser,
            name,
            email
        };

        const updatedUsers = users.map(user =>
            user.id === currentUser.id
                ? updatedUser
                : user
        );

        setUsers(updatedUsers);
        setCurrentUser(updatedUser);

        return {
            success: true,
            message: "Profile updated successfully!"
        };
    };


    // DELETE CUSTOMER (ADMIN FUNCTION)
    const deleteUser = (id) => {

        const userToDelete = users.find(
            user => user.id === id
        );

        // Prevent deleting admin accounts
        if (!userToDelete || userToDelete.role === "admin") {
            return false;
        }

        const updatedUsers = users.filter(
            user => user.id !== id
        );

        setUsers(updatedUsers);

        return true;
    };


    return (
        <AuthContext.Provider
            value={{
                users,
                currentUser,
                register,
                login,
                logout,
                updateProfile,
                deleteUser
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}


// Custom hook
export function useAuth() {
    return useContext(AuthContext);
}
