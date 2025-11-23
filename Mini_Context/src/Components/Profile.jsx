import React, {useContext} from 'react'
import Usercontext from '../Context/UserContext'

const Profile = () => {

    const {user} = useContext(Usercontext);

  if(!user) return <div>Please Login</div>

  return <div>Welcome {user.username}, {user.password}</div>
}

export default Profile
