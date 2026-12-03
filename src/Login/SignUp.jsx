import HCaptcha from '@hcaptcha/react-hcaptcha';
import { useState, useRef } from 'react';
import { supabase } from '../lib/supabaseClient';

export default function SignUp(){
    const [errorMessage, setErrorMessage] = useState("");

    const [captchaToken, setCaptchaToken] = useState();
    const captcha = useRef();

    const signUp = async (formData) => {
        try{
            const email = formData.get("email");
            const password = formData.get("password");

            const { data, error } = await supabase.auth.signUp({
                email: email,
                password: password,
                options: { captchaToken: captchaToken },
            });

            setErrorMessage(error.message || "Account created.");
        } 
        catch(error)
        {
            console.log(`${error.name}: ${error.message}`);
            setErrorMessage(`${error.name}: ${error.message}`);
        }

        captcha.current.resetCaptcha();
    };

    return(
        <>
            <form action={signUp}>
                <h1>Create Account</h1>
                <label>
                    Email:
                    <input type="email" name="email" required />
                </label>
                <label>
                    Password:
                    <input type="password" name="password" required />
                </label>
                <HCaptcha
                    ref={captcha}
                    sitekey="6740ee40-c81c-42a4-ab6c-00c894caae36"
                    onVerify={(token) => {
                        setCaptchaToken(token)
                    }}
                />
                <button type="submit">Submit</button>
            </form>
            <p>{errorMessage}</p>
        </>
    )
}