
import { createContext, useContext, useState } from "react";

const CategoryContext = createContext();

const initialCategories = [
    { id: 1, name: "Electronics" },
    { id: 2, name: "Fashion" },
    { id: 3, name: "Accessories" }
];

export function CategoryProvider({ children }) {
    const [categories, setCategories] = useState(() => {
        const saved = localStorage.getItem("categories");
        return saved ? JSON.parse(saved) : initialCategories;
    });

    const saveCategories = (updatedCategories) => {
        setCategories(updatedCategories);
        localStorage.setItem("categories", JSON.stringify(updatedCategories));
    };

    const addCategory = (name) => {
        saveCategories([
            ...categories,
            { id: Date.now(), name }
        ]);
    };

    const updateCategory = (id, name) => {
        saveCategories(
            categories.map(category =>
                category.id === id ? { ...category, name } : category
            )
        );
    };

    const deleteCategory = (id) => {
        saveCategories(categories.filter(category => category.id !== id));
    };

    return (
        <CategoryContext.Provider value={{
            categories,
            addCategory,
            updateCategory,
            deleteCategory
        }}>
            {children}
        </CategoryContext.Provider>
    );
}

export function useCategories() {
    return useContext(CategoryContext);
}
