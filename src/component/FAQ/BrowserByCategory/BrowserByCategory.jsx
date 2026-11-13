import Style from './BrowserByCategory..module.css'

const Categories = [
    {
        id: "orders",
        title: "Orders & Tracking",
        description: "Orders, cancellations and tracking",
        icon: "fa-box"
    },
    {
        id: "shipping",
        title: "Shipping & Delivery",
        description: "Delivery times and shipping charges",
        icon: "fa-truck"
    },
    {
        id: "returns",
        title: "Returns & Refunds",
        description: "Returns, exchanges and refunds",
        icon: "fa-rotate-left"
    },
    {
        id: "payments",
        title: "Payments",
        description: "Payment methods and security",
        icon: "fa-credit-card"
    },
    {
        id: "products",
        title: "Products & Shopping",
        description: "Products, search and availability",
        icon: "fa-bag-shopping"
    },
    {
        id: "wishlist",
        title: "Wishlist & Cart",
        description: "Saved products and cart help",
        icon: "fa-heart"
    }
];

function BrowserByCategory({selectedCategory , onSelectCategory}){
    return(
<div className={Style.BrowserByCategory}>

<div className={Style.CategoryHeading}>
<h2>Browse by Category</h2>
<p>Choose a category to find the answers you're looking for.</p>
</div>

<div className={Style.CategoryGrid}>
{Categories.map((cat) => (
<button type='button' key={cat.id} onClick={() => onSelectCategory(cat.id)} className={`${Style.CategoryCard} ${selectedCategory === cat.id ? Style.ActiveCategory : ""}`}   aria-pressed={selectedCategory === cat.id}>
<div className={Style.CategoryIcon}>
<i className={`fa-solid ${cat.icon}`}></i>
</div>
<div className={Style.CategoryContent}>
<h5>{cat.title}</h5>
<p>{cat.description}</p>
</div>
<i className={`fa-solid fa-arrow-right ${Style.CategoryArrow}`}></i>
</button>
))}
</div>
</div>
    )
}
export default BrowserByCategory;