import { createContext } from "react";
import { doctors } from "../assets/assets_frontend/assets";
export const AppContext = createContext()

const AppContextProvider = (props) => {
    const currencySymbol = '$'
    const adrEmail = 'ayoub.benhebbadj@univ-boumerdes.com'
    const value = {
        doctors,
        currencySymbol,
        adrEmail

    }
    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}
export default AppContextProvider