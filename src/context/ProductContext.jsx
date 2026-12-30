
import { createContext, useContext, useState } from "react";
import initialProducts from "../data/products";

const ProductContext = createContext();

export function ProductProvider({ children }) {
    const [products, setProducts] = useState(() => {
        const savedProducts = localStorage.getItem("products");
        return savedProducts
            ? JSON.parse(savedProducts)
            : initialProducts;
    });

    const saveProducts = (updatedProducts) => {
        setProducts(updatedProducts);
        localStorage.setItem("products", JSON.stringify(updatedProducts));
    };

    const addProduct = (product) => {
        const newProduct = {
            ...product,
            id: Date.now(),
            stock: Number(product.stock) || 0
        };

        saveProducts([...products, newProduct]);
    };

    const updateProduct = (updatedProduct) => {
        saveProducts(
            products.map(product =>
                product.id === updatedProduct.id
                    ? updatedProduct
                    : product
            )
        );
    };

    const deleteProduct = (id) => {
        saveProducts(products.filter(product => product.id !== id));
    };

    const addStock = (id, quantity) => {
        saveProducts(
            products.map(product =>
                product.id === id
                    ? {
                        ...product,
                        stock: (Number(product.stock) || 0) + Number(quantity)
                    }
                    : product
            )
        );
    };

    const reduceStock = (id, quantity) => {
        saveProducts(
            products.map(product =>
                product.id === id
                    ? {
                        ...product,
                        stock: Math.max(
                            0,
                            (Number(product.stock) || 0) - Number(quantity)
                        )
                    }
                    : product
            )
        );
    };

    return (
        <ProductContext.Provider
            value={{
                products,
                addProduct,
                updateProduct,
                deleteProduct,
                addStock,
                reduceStock
            }}
        >
            {children}
        </ProductContext.Provider>
    );
}

export function useProducts() {
    return useContext(ProductContext);
}
