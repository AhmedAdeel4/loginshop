import './ShopPage.css'
import ProductCard from '../../Components/ProductCard/ProductCard'
import { useEffect, useState } from 'react'
import axios from 'axios';
// import { console } from 'inspector';
import { ThreeDots } from 'react-loader-spinner';

export default function ShopPage () {
    const [Products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(()=>{
        setIsLoading(true);
        setTimeout(()=>{
            axios('http://localhost:3004/Product').then((data)=>{
                setProducts(data.data);
                console.log(data.data);
                setIsLoading(false);
            })
        },2000);
    },[])

    if(isLoading) return <ThreeDots
    visible={true}
    height="80"
    width="80"
    color="#4fa94d"
    radius="9"
    ariaLabel="three-dots-loading"
    wrapperStyle={{}}
    wrapperClass=""
  />
    return (
        <div className='ShopPage'>
            {Products.map((Product, i)=>{
                return(
                    <ProductCard 
                    key={i}
                    image={Product.image}
                    title={Product.title}
                    price={Product.price}
                    />)
        })}
        </div>
    )
}