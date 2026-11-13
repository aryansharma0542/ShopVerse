
import { useState , useRef  , useEffect , useCallback } from 'react';
import faqData from '../faqData';
import Style from './FAQSection.module.css';

function FAQSection({selectedCategory , searchQuery, onViewAll , onScrollReady}) {


const [openQuestion, setOpenQuestion] = useState(null);

const FAQRef = useRef(null);
// Search text
const searchText = searchQuery.toLowerCase().trim();

// Selected category aur search ke according FAQs filter karna
const filteredCategories = faqData.filter((category) => {
return (selectedCategory === "" || category.id === selectedCategory)}).map((category) => {

const filteredQuestions = category.questions.filter((item) => (
item.question.toLowerCase().includes(searchText) || item.answer.toLowerCase().includes(searchText)));

return {
...category,
questions: filteredQuestions
}}).filter((category) => category.questions.length > 0);


// Selected category ka title
const selectedCategoryData = faqData.find((category) => category.id === selectedCategory);

// Heading change karna
const heading = selectedCategoryData ? selectedCategoryData.title + " FAQs" : searchText ? "Search Results" : "Popular Questions";

// View All FAQs
const handleViewAll = () => {
setOpenQuestion(null);
onViewAll();
};

const scrollToFAQ = useCallback(() => {
    FAQRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}, []);

useEffect(() => {
    onScrollReady(scrollToFAQ);
}, [scrollToFAQ, onScrollReady]);
    return (

<section ref={FAQRef} className={Style.FAQSection}>

{/* FAQ Header */}
<div className={`mb-3 ${Style.FAQHeader} mb-lg-3`}>
<div>
<h2>{heading}</h2>
<p>Find answers to your questions below.</p>
</div>
{/* View All FAQs - Always Visible */}
<button type="button" className={Style.ViewAllFAQs} onClick={handleViewAll}>View All FAQs<i className="fa-solid fa-arrow-right"></i></button>
</div>
{/* FAQ Questions */}
<div className={Style.FAQList}>
{filteredCategories.length > 0 ? (
filteredCategories.map((category) => (
<div className={` ${Style.FAQCategoryGroup} mb-4 mb-lg-4`} key={category.id} >
{/* Category Title */}
{!selectedCategory && (
<h3 className={` ${Style.CategoryTitle} mb-0 mb-lg-0`}>
{category.title}
</h3>
)}
{/* Questions */}
{category.questions.map((item, index) => {
const questionId = `${category.id}-${index}`;
const isOpen = openQuestion === questionId;
return (
<div
                                        className={`${Style.FAQItem} ${
                                            isOpen ? Style.ActiveFAQ : ""
                                        }`}
                                        key={questionId}
                                    >

                                        {/* Question Button */}

                                        <button
                                            type="button"
                                            className={Style.QuestionButton}
                                            onClick={() => {

                                                setOpenQuestion(
                                                    isOpen ? null : questionId
                                                );

                                            }}
                                            aria-expanded={isOpen}
                                        >

                                            <span>
                                                {item.question}
                                            </span>

                                            <i
                                                className={`fa-solid ${
                                                    isOpen
                                                        ? "fa-minus"
                                                        : "fa-plus"
                                                } ${Style.QuestionIcon}`}
                                            ></i>

                                        </button>


                                        {/* Answer */}

<div className={`${Style.Answer} ${isOpen ? Style.ShowAnswer : ""}`}>
    <div className={Style.AnswerInner}>
        <p>{item.answer}</p>
    </div>
</div>
                                    </div>

                                );

                            })}

                        </div>

                    ))

                ) : (

                    /* No Results */

                    <div className={Style.NoResults}>

                        <i className="fa-solid fa-magnifying-glass"></i>

                        <h4>No questions found</h4>

                        <p>
                            Try searching with another keyword or browse our categories.
                        </p>

                    </div>

                )}

            </div>

        </section>

    );
}

export default FAQSection;
