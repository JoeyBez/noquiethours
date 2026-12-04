import { useState } from "react";
import { useFormStatus } from 'react-dom';
import { supabase } from "../lib/supabaseClient";
import Loader from "../Loader";

export default function SignIn(props){
    const {user} = props;
    const [loading, setLoading] = useState(false);
    const {formPending} = useFormStatus();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const login = async () => {
        setLoading(true);

        const {data, error} = await supabase.auth.signInWithPassword({
            email: email,
            password: password
        });

        if(error){
            console.error(error.message);
        }

        setLoading(false);
    };

    const logout = async () => {
        setLoading(true);
        try{
            await supabase.auth.signOut();
            setLoading(false);
        } catch (error) {
            console.error(error.message);
            setLoading(false);
        }
        
    };

    if(loading){
        return <Loader />;
    }

    if(user){
        return(
            <section>
                <p>Logged in as {user.email}</p>
                <button onClick={logout}>Log Out</button>
            </section>
        );
    }

    return(
        <section>
            <h1>Log In</h1>
            <form action={login}>
                <label>
                    Email
                    <br />
                    <input type="email" name="email" required value={email} onChange={(e) => setEmail(e.target.value)}/>
                </label>
                <br />
                <br />
                <label>
                    Password
                    <br />
                    <input type="password" name="password" required value={password} onChange={(e) => setPassword(e.target.value)}/>
                </label>
                {/* <HCaptcha
                    ref={captcha}
                    sitekey="6740ee40-c81c-42a4-ab6c-00c894caae36"
                    onVerify={(token) => {
                        setCaptchaToken(token)
                    }}
                /> */}
                <br />
                <br />
                <button type="submit" disabled={formPending}>Log In</button>
            </form>
        </section>
    )
}