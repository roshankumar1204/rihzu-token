import React, { useState } from "react";
import { Principal } from "@dfinity/principal";
import { token_backend , canisterId , createActor} from "../../../declarations/token_backend";
import { AuthClient } from "@dfinity/auth-client";

function Transfer() {
  const[id,setid]=useState("");
  const[amt, setamt]=useState("");
  
  // const[btnText,setbutnText]=useState("transfer");
  const[isdisable,setdisable]= useState(false);
  const[resultstaus,setresult]=useState();
  const[isHiden,setHiden]=useState(true);

  async function handleClick() {
    setHiden(true);
    setdisable(true);
   
    


    const recipent = Principal.fromText(id);
    const amount = Number(amt);

    const authClient = await AuthClient.create();
    const identity = await authClient.getIdentity();

    const authenticatedCannister = createActor(canisterId,{
      agentOptions: {
        identity,
      },
    });


    const result = await authenticatedCannister.transferToken(recipent,amount)
    setresult(result);
    setHiden(false);
    setdisable(false);

    
  }

  return (
    <div className="window white">
      <div className="transfer">
        <fieldset>
          <legend>To Account:</legend>
          <ul>
            <li>
              <input
                type="text"
                id="transfer-to-id"
                value={id}
                onChange={(e)=>setid(e.target.value)}
              />
            </li>
          </ul>
        </fieldset>
        <fieldset>
          <legend>Amount:</legend>
          <ul>
            <li>
              <input
                type="number"
                id="amount"
                value={amt}
                onChange={(e)=>setamt(e.target.value)}

              />
            </li>
          </ul>
        </fieldset>
        <p className="trade-buttons">
          <button disabled={isdisable} id="btn-transfer" onClick={handleClick} >
            Transfer
          </button>
        </p>
        <p isHiden={isHiden}>{resultstaus}</p>
      </div>
    </div>
  );
}

export default Transfer;
