import React from 'react'
import { useRecoilState } from 'recoil'
import {$auth} from '../../store/auth'

export default function LogOutBTN() {
    const [auth, setAuth] = useRecoilState($auth);
    console.log (auth);

    function handelLogOut (){
        setAuth({
            isAuth:false,
            user:null,
        });
        localStorage.removeItem('logged in')
    }
  return (
    <button onClick={handelLogOut}>LogOut</button>
  )
}
