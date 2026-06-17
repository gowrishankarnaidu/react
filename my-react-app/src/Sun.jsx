import UserContext from "../Context.jsx";
import Recieve from "./Recieve.jsx"

function Variant()
{
    return (
        <UserContext.Provider value="Gowrishankar">
            <Recieve></Recieve>
        </UserContext.Provider>
    );
}
export default Variant;