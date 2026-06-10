import { useState } from 'react';
import { useForm } from 'react-hook-form';


export default function SignUpForm() {
    const { register, handleSubmit, formState: { errors }} = useForm();

    function onSubmit(data){
        alert(`submitted email: ${data.email} password: ${data.password}`);
    }

    return(
        <div style={{ maxWidth: '400px', margin: '0 auto' }}>
            <h1>Sign Up</h1>
            
            <form onSubmit={handleSubmit(onSubmit)}>
                <div style={{ marginBottom: '1rem' }}>
                    <label>
                        Email
                        <input 
                            type="email" 
                            placeholder="Enter your email"  
                            {...register('email', { required: "Email is required" })} 
                        />
                    </label>
                </div>

                <div style={{ marginBottom: '1rem' }}>
                    <label>
                        Password
                        <input 
                            type="password" 
                            placeholder="Enter your password"  
                            {...register('password', { 
                                required: "Password is required",
                                minLength: {
                                    value: 6,
                                    message: "Password must be at least 6 characters"
                                }
                            })} 
                        />
                    </label>
                </div>

                <button type="submit">Sign Up</button>
            </form>
        </div>
    );
}