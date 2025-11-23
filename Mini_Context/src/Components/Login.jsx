import React, {useState, useContext} from 'react'
import Usercontext from '../Context/UserContext'

const Login = () => {
    const [username, setusername] = useState('')
    const [password, setpassword] = useState('')

    const {setuser} = useContext(Usercontext)

    const HandleSubmit = (e) => {
        e.preventDefault();
        setuser({username, password})
    }

  return (
    <div>
        <h2>Login</h2>
        <input type="text" 
        value={username}
        onChange={(e) => setusername(e.target.value)}
        placeholder='Username' /> &nbsp;
        <input type="text" 
        value={password}
        onChange={(e) => setpassword(e.target.value)} 
        placeholder='Password' />
        <button onClick={HandleSubmit}>Submit</button>
    </div>
  )
}

export default Login
