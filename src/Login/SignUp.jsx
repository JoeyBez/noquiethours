import HCaptcha from '@hcaptcha/react-hcaptcha';
import { useState, useRef } from 'react';
import { supabase } from '../lib/supabaseClient';
import { useFormStatus } from 'react-dom';
import Loader from '../Loader';

export default function SignUp(){
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const {formStatus} = useFormStatus();

    const [loading, setLoading] = useState(false);

    const [captchaToken, setCaptchaToken] = useState();
    const captcha = useRef();

    const signUp = async (formData) => {
        try{
            setLoading(true);

            const { data, error } = await supabase.auth.signUp({
                email: email,
                password: password,
                options: { 
                    // captchaToken: captchaToken,
                },
            });

            if(error) setErrorMessage(error.message);
            
            // captcha.current.resetCaptcha();
            setLoading(false);
        } 
        catch(error)
        {
            console.log(`${error.name}: ${error.message}`);
            setErrorMessage(`${error.name}: ${error.message}`);
            
            // captcha.current.resetCaptcha();
            setLoading(false);
        }
    };

    return(
        <>
            <form action={signUp}>
                <h1>Create Account</h1>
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
                <button type="submit" disabled={formStatus}>Submit</button>
            </form>
            <p>{errorMessage}</p>
            {loading && <Loader />}
        </>
    )
}