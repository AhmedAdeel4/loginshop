import { useRecoilState } from 'recoil'
import { $CountCard } from '../../store'
import './ProductCard.css'

export default function ProductCard (props) {
    const [count, setCount] = useRecoilState($CountCard)
    return (
        <div className='ProductCard'>
            <img src={props.image} height={'200'} width={'200'} alt='img'/>
            <div className='price'>Price:{props.price}</div>
            <h1>{props.title} </h1>
            <div className='Card-Icon'>
                <button onClick={()=>{
                    return(
                        setCount(count+1)
                    )
                }}>Add</button>
                <button onClick={()=>{
                    return(
                        setCount(count-1)
                    )
                }}>Remove</button>
            </div>
        </div>
    )
}