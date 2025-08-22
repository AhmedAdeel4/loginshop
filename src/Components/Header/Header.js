import { Link } from 'react-router-dom'
import './Header.css'
import { $CountCard } from '../../store'
import { useRecoilState } from 'recoil'
import icon from '../../img/shopping-cart.png'
import LogOutBTN from '../Buttons/LogOutBTN'


export default function Header () {
    const [count] = useRecoilState($CountCard)
    return (
        <div className='Header'>
            <nav>
                <Link to={'/'}>Home</Link>
                <Link to={'/shop'}>Shop</Link>
                <Link to={'/contact'}>Contact</Link>
                <Link to={'/*'}></Link>
            </nav>

            <div className='right-header'>
                <img width={30} height={30} src={icon} alt='Icon' />
                <p>{count}</p>
                <LogOutBTN />
            </div>
        </div>
    )
}