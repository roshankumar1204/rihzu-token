import React, { useState } from "react";
import { token_backend , canisterId , createActor} from "../../../declarations/token_backend";
import { AuthClient } from "@dfinity/auth-client";



function Faucet(props) {
     

  const[isdisable, setdisable]=useState(false)
  const[buttonText,setbuttonText]=useState("gimme gimme")
  async function handleClick(event) {
    setdisable(true);

    const authClient = await AuthClient.create();
    const identity = await authClient.getIdentity();

    const authenticatedCannister = createActor(canisterId,{
      agentOptions: {
        identity,
      },
    });

    
  // const result = await  token_backend.allotToken();    for local auth and trasfer

   const result = await  authenticatedCannister.allotToken();
   setbuttonText(result);

  }

  return (
    <div className="blue window">
      <h2>
        <span role="img" aria-label="tap emoji">
          🚰
        </span>
        Faucet
      </h2>
      <label>Get your free riZhu tokens here! Claim 1000 rzu coins to your account {props.userPrincipal1} </label>
      <p className="trade-buttons">
        <button disabled={isdisable} id="btn-payout" onClick={handleClick}>
          {buttonText}
        </button>
      </p>
    </div>
  );
}

export default Faucet;
