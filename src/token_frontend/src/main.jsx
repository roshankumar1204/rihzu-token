import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { AuthClient } from "@dfinity/auth-client";
import './index.scss';

const init = async() => {
const authClient = await AuthClient.create();

if(await authClient.isAuthenticated()){
handleAutentication(authClient);
}else{ await authClient.login({
   identityProvider:"https://identity.ic0.app/#authorize",
    onSuccess: () => {
      handleAutentication(authClient);
    },
  });
}
}


async function handleAutentication(authClient){
  const identity = await authClient.getIdentity();
  const userPrincipal = identity._principal.toString();
  console.log(userPrincipal);                                             // to get the current id 
  
  
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <App loggedinPrinciple={userPrincipal}/>
    </React.StrictMode>,
);

}

init();


