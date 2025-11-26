import { useRef, useState } from 'react';
import './Login.css';
import Input from './Input';

export default function Login({ }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const submitRef = useRef();

    const sendLogin = () => {
        console.log({
            email,
            password
        })
    }
    return (
        <div className=''>
            <div className="form">
                <div className="form-group">
                    <label htmlFor="email">Email</label>
                    <Input
                        label="Email"
                        id="email"
                        type="email"
                        name="email"
                        onKeyUp={(data) => setEmail(data)}
                        format={/(.*)@(.*)/}
                        errorMsg="L'adresse email doit comporter un @"
                        submit={submitRef}
                            />
                    {email}
                </div>
                <div className="form-group">
                    <label htmlFor="password">Mot de passe</label>
                    <input type="password" name="password" id="password" onKeyUp={(e) => setPassword(e.target.value)} />
                </div>
                <div className="form-group">
                    <button onClick={sendLogin} ref={submitRef}>Connexion</button>
                </div>
            </div>
        </div>
    )
}