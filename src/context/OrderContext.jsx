
import { createContext, useContext, useState } from "react";

const OrderContext = createContext();

export function OrderProvider({ children }) {
    const [orders, setOrders] = useState(() => {
        const savedOrders = localStorage.getItem("orders");
        return savedOrders ? JSON.parse(savedOrders) : [];
    });

    const saveOrders = (updatedOrders) => {
        setOrders(updatedOrders);
        localStorage.setItem("orders", JSON.stringify(updatedOrders));
    };

    const addOrder = (order) => {
        const newOrder = {
            ...order,
            id: Date.now(),
            orderDate: new Date().toLocaleDateString(),
            status: "Pending"
        };

        saveOrders([...orders, newOrder]);

        return newOrder;
    };

    const updateOrderStatus = (id, status) => {
        const updatedOrders = orders.map(order =>
            order.id === id
                ? { ...order, status }
                : order
        );

        saveOrders(updatedOrders);
    };

    const deleteOrder = (id) => {
        saveOrders(orders.filter(order => order.id !== id));
    };

    return (
        <OrderContext.Provider
            value={{
                orders,
                addOrder,
                updateOrderStatus,
                deleteOrder
            }}
        >
            {children}
        </OrderContext.Provider>
    );
}

export function useOrders() {
    return useContext(OrderContext);
}
