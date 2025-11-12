import { useEffect, useState } from 'react';
import './App.css'
import Login from './Components/Login'
import Product from './Components/Product'
import User from './Components/User';

export default function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3000/user/1',{
      method: "POST"
    })
      .then(result => result.json())
      .then(data => setUsers(data.data));
  }, [setUsers])

  const [counter, setCounter] = useState(0);

  return (
    <div className="welcome">
      Bienvenu sur ce site.
      { users.map(user => <User user={user} />)}
      {/* <button onClick={() => setCounter((prev) => prev + 1)}>Cliquez ici {counter}</button>
      <Login /> */}
      {/* {products.map(product => (
        <Product product={product} />
      ))} */}

    </div>
  )
}
