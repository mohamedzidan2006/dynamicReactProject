import noImg from './download.png'
import profile from './profile.jpg'
export default function Card({product}) {
     let domin='http://82.112.241.233:2007';
  return (
    <div className="card bg-base-100 w-96 shadow-sm">
  <figure>
    <img className=" w-75 h-50 object-contain "
      src={ product.coverImg ? domin+product.coverImg?.url:noImg}
      alt="photo" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">{product.title}</h2>
    <p> price:${product.price}</p>
    <div className="card-actions justify-end">
      <button className="btn btn-primary">Buy Now</button>
    </div>
  </div>
</div>
  )
}
