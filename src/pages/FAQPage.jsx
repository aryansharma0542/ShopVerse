import FAQBanner from "../component/FAQ/FAQBanner/FAQBanner";
import { useState , useEffect} from 'react';
import BrowserByCategory from "../component/FAQ/BrowserByCategory/BrowserByCategory";
import FAQSection from "../component/FAQ/FAQSection/FAQSection";
import ContactSupport from "../component/FAQ/ContactSupport/ContactSupport";

function FAQ(){
const[searchQuery , setSearchQuery] = useState("");
const [scrollToFAQ, setScrollToFAQ] = useState(null);
    const [selectedCategory, setSelectedCategory] = useState("");
const [searchSubmitted, setSearchSubmitted] = useState(false);
const handleSearch = () => {
    setSearchSubmitted(true);
};


    const handleViewAll = () => {
    setSelectedCategory("");
    setSearchQuery("");
};

useEffect(() => {
    if (selectedCategory && scrollToFAQ) {
        scrollToFAQ();
    }
}, [selectedCategory, scrollToFAQ]);


useEffect(() => {
    if (searchSubmitted && scrollToFAQ) {
        scrollToFAQ();
        setSearchSubmitted(false);
    }
}, [searchSubmitted, scrollToFAQ]);
    return(
<>
<FAQBanner
searchQuery={searchQuery}
    onSearch={handleSearch}
onSearchChange={setSearchQuery}
/>

<BrowserByCategory 
selectedCategory={selectedCategory}
onSelectCategory={setSelectedCategory}
/>

<FAQSection  
    selectedCategory={selectedCategory}
    searchQuery={searchQuery}
    onViewAll={handleViewAll}
  onScrollReady={(fn) => setScrollToFAQ(() => fn)}
/>

<ContactSupport />
</>
    )
}
export default FAQ;