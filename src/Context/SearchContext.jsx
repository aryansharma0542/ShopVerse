import { useState , useMemo , createContext } from "react";

export const SearchContext = createContext();

function SearchProvider({children}){
   const[searchInput , setSearchInput] = useState("");
    const [search , setSearch] = useState("");
    const value = useMemo(() => ({search , setSearch , searchInput , setSearchInput}), [search , searchInput]);
    return(
 <SearchContext.Provider value={value}>
    {children}
 </SearchContext.Provider>
    )
}

export default SearchProvider;