import { useState } from 'react';
import { token_backend } from 'declarations/token_backend';
import App1 from './components/App1';

function App(props) {
  // const [greeting, setGreeting] = useState('');

  // function handleSubmit(event) {
  //   event.preventDefault();
  //   const name = event.target.elements.name.value;
  //   token_backend.greet(name).then((greeting) => {
  //     setGreeting(greeting);
  //   });
  //   return false;
  // }

  return (
   <div>
    <App1  userPrincipal={props.loggedinPrinciple} />
   </div>
  );
}

export default App;
