import { createContext , useMemo , useState } from "react";

export const OrderContext = createContext();





export const OrderProvider = ({children}) => {
    const[orderDetails , setOrderDetails] = useState(() => {
            const savedData = localStorage.getItem("orderDetails");

    return savedData ? JSON.parse(savedData) : null;
    })

    const value = useMemo(() => ({orderDetails , setOrderDetails}), [orderDetails]);

    return(
        <OrderContext.Provider value={value}>
            {children}
        </OrderContext.Provider>
    )
}