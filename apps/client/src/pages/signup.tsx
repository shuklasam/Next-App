import {Signup} from "@repo/ui/Components/Signup";
import axios from "axios";

export default function SignupPage(){
    return (
        // here the functionality is created for the client app for the component - Signup
        <Signup onClick={async (username, password) => {
            const response = await axios.post("/api/signup", {username, password});
            localStorage.setItem("token", response.data.token);
        }}/>
    )
}
