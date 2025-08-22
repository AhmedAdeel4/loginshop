import React from 'react'
import Header from '../Components/Header/Header'
import { Outlet } from 'react-router-dom'
import { useRecoilState } from 'recoil'
import Header2 from '../Components/Header2/Header2'
import { $auth } from '../store/auth'

export default function LayOut() {
    const [auth] = useRecoilState($auth);

    const renderHeader = ()=> (auth.isAuth ? <Header/> : <Header2/>);
  return (
    <div>
        {renderHeader()}
        <Outlet/>
    </div>
  )
}
