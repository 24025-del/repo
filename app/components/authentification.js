"use client";
import { useState } from "react";
import Affichage from "./affichage";
import { router } from "next/router";

export default function Athe(){
    const [login,setlogin]=useState("")
    const [password,setpassword]=useState("");


    function handelling(event){
        event.preventDefault;
        //methode utiliser sans usestate;
        // const login=event.target.login.value;
        // const password=event.target.password.value;
        if(login=="medyahye" && password=="1234"){
            router.push("/pages/A?user="+login);
        }
        else{
            alert("votre login et password incorrect")
        }
    }


return(
<>
<header style={{margin:"10px",padding:"5px",justifyContent:"center",alignItems:"center",display:"flex",background:"yellow",borderRadius:"15px"}}>authentification</header>
<div>

<form style={{display:"flex",padding:"10px"}} >
<label  style={{margin:"5px"}}>login</label>
<input type="text" placeholder="Votre login" onChange={(e)=>{setlogin(e.target.value)}}></input>
<label style={{margin:"5px"}}>password</label>
<input type="password" placeholder="Votre password" name="password" onChange={(e)=>{setpassword(e.target.value)}} ></input>
<button style={{marginLeft:"10px",borderRadius:"10px" ,background:"green",color:"white"}} onClick={handelling}>Entre</button>
</form>



</div>




</>



)






}