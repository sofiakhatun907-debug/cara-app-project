import { createContext } from "react";
import { blog_list, brand_list, people_list, product_list } from "../img/img";



export const StoreContext = createContext(null)

const StoreContextProvider = (props) => {

        const contextValue = {
           product_list,
           brand_list,
           blog_list,
           people_list
               
        }
        
        return (
            <StoreContext.Provider value={contextValue}>
                {props.children}
            </StoreContext.Provider>
        )

}

export default StoreContextProvider 