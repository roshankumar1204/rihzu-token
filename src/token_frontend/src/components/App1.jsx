import React from "react";
import Header from "./Header";
import Faucet from "./Faucet";
import Balance from "./Balance";
import Transfer from "./Transfer";

function App1(props) {

  return (
    <div id="screen">
      <Header />
      <Faucet  userPrincipal1={props.userPrincipal} />
      <Balance />
      <Transfer />
    </div>
  );
}

export default App1;
