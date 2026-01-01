import {Signup} from "@repo/ui/Components/Signup";


export default function SignupPage(){
    return (
        // here the functionality is created for the client app for the component - Signup
        <Signup onClick={(email, password) => {
            alert(email);
            alert(password);
        }}/>
    )
}