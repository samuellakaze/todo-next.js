"use client"

import React, { useState, type FormEvent, type ChangeEvent } from "react";
export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
   const valid=email.trim()!==""&&password.length>=6&&password===confirm

   const handleSubmit=async(e?: FormEvent)=>{
    e?.preventDefault();
    if(!valid){
        setMessage("The password should have at least 6 characters and match the confirm password");
        return;
        setLoading(true);
        setMessage(null);

        try{
            const res = await fetch("api/signup",{
                method:"POST",
                headers:{"content-type":"application/json"},
                body:JSON.stringify({email,password})
            });
            const data = await res.json();
            if(!res.ok) throw new Error (data!.message||"signup completed successfully");
            setMessage("signup completed successfully");
            setEmail("");
            setPassword("");
            setConfirm("");
        }catch(err:any){
            setMessage(err?.message??String(err));
        }finally{
            setLoading(false);

        }
        }

        }
    

   


  return(
    <div>
        <h1>SIGNUP</h1>

    <form action="post" onSubmit={(e) => void handleSubmit(e)}>
        <label> Email:
            <input type="email" value={email} onChange={(e: ChangeEvent<HTMLInputElement>)=>setEmail(e.target.value)} required/>
            
        </label>
        <label> Password:
            <input type="password" value={password} onChange={(e: ChangeEvent<HTMLInputElement>)=>setPassword(e.target.value)} required/>
        </label>
        <label> Confirm Password:
            <input type="password" value={confirm} onChange={(e: ChangeEvent<HTMLInputElement>)=>setConfirm(e.target.value)} required/>
        </label>    
        <button type="submit" disabled={!valid || loading}>
            {loading ? 'Signing up...' : 'Sign up'}
        </button>
        <button type="button" onClick={() => { setEmail(''); setPassword(''); setConfirm(''); setMessage(null); }}>
            Clear
        </button>
        {message && <p>{message}</p>}

    </form>
    </div>
  );

}
