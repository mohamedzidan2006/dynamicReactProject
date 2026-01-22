import { useEffect, useState } from 'react';
import Card from './Card';
import axios from 'axios';
import profile from './profile.jpg'
export default function ShopPage() {
    let domin='http://82.112.241.233:2007';
    const[Product,setProduct]=useState([]);
  const[catagory,setcatagory]=useState([]);
  const showcategory=(id)=>{
    setActiveCategory(id);
    let endpoint='/api/categories/' +id ;
    let url=domin+endpoint;
   axios.get(url,{
    params:{
      populate:{
        products:{
          populate:'*',
        }
      }
    }
   }
   ).then((res)=>{
    let categoryAPI=res.data.data.products;
    setProduct(categoryAPI);
   })
  }
  const showAllCategory=()=>{
    setActiveCategory(null);
      let endPoint='/api/products?populate=*';
    let url=domin+endPoint;
      axios.get(url).then((res)=>{
      let productAPT=res.data.data;
      setProduct(productAPT);
    })
  }
  const[ActiveCategory,setActiveCategory]=useState(null);
  useEffect(()=>{
    let endPoint='/api/products?populate=*';
    let endcatagory='/api/categories';
    let url=domin+endPoint;
    let url2=domin+endcatagory;
    axios.get(url2).then((res)=>{
      let catagoryAPI=res.data.data;
      setcatagory(catagoryAPI)
    })
    axios.get(url).then((res)=>{
      let productAPT=res.data.data;
      setProduct(productAPT);
    })
  },[])
  return (
    <div className="w-full h-dvh flex flex-col  items-center  gap-4">
     <div className="navbar bg-base-100 shadow-sm">
  <div className="flex-1">
    <a className="btn btn-ghost text-xl">OurShop</a>
  </div>
  <div className="flex gap-2">
    <input type="text" placeholder="Search" className="input input-bordered w-24 md:w-auto" />
    <div className="dropdown dropdown-end">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">
        <div className="w-10 rounded-full">
          <img
            alt="Tailwind CSS Navbar component"
            src={profile} />
        </div>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li>
          <a className="justify-between">
            Profile
            <span className="badge">New</span>
          </a>
        </li>
        <li><a>Settings</a></li>
        <li><a>Logout</a></li>
      </ul>
    </div>
  </div>
</div>
<div className='w-full flex items-center gap-3 justify-center'>
  {
    catagory.map((el)=>{
      return <button onClick={()=>showcategory(el.documentId)} key={el.documentId} className={ ActiveCategory==el.documentId?'btn btn-dark': 'btn btn-primary'}>{el.name}</button>
    })
  }
  <button onClick={showAllCategory} className='btn btn-secondary'>All catogert</button>
</div>
    <div>
      <h1 className='text-3xl text-[black]'>Our Product</h1>
    </div>
    <div className='flex  flex-wrap items-center justify-center gap-4'>
      {
        Product.map((el)=>{
          return <Card key={el.documentId} product={el} />
        })
      }
            </div>
    </div>
  )
}
