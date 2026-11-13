import Style from './FAQBanner.module.css'


function FAQBanner({searchQuery , onSearchChange ,  onSearch}){
    return(
<div className={Style.FAQBanner}>
<div className={Style.BannerContent}>
<h1 className={Style.BannerHeading}>Frequently Asked Questions</h1>
<p className={` ${Style.BannerDescription} mb-3 mb-sm-3  mb-md-3`}>Find answer to common questions about shopping with ShopVerse</p>
<div className={Style.SearchWrapper}>
<i className={`fa-solid fa-magnifying-glass ${Style.SearchIcon}`}></i>
<input type="text" placeholder='Search by questions or keyword...' className={Style.SearchInput}  onKeyDown={(e) => { if (e.key === "Enter") {onSearch()}}} value={searchQuery} onChange={(e) => onSearchChange(e.target.value)} />
</div>
</div>
</div>
    )
}
export default FAQBanner;