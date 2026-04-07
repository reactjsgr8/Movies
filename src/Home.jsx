import { useEffect, useRef, useState } from "react";
import MovieList from "./MovieList";


function Home(){

    const [movies,setMovies]=useState([]);
    const inputRef = useRef("");
    const fetchmovie=async(query)=>{
        const res=await fetch(`http://www.omdbapi.com/?apikey=2a4651aa&s=${query}`)
        const data=await res.json();
        console.log(data);
        setMovies(data.Search  || []);
        //console.log(data.Search );
    }

    useEffect(()=>{
        fetchmovie("Iron Man");
    },[])

    const handleSearch=(e)=>{
        e.preventDefault();
        const query=inputRef.current.value.trim();
        if(query) fetchmovie(query)
    }

    return (
        <>
            
            <div className="home">
                <form onSubmit={handleSearch}>
                    <input className="searchInput" ref={inputRef} placeholder="Search for a movie..." />
                    <button type="submit">Search 🔎</button>
                </form>
                

                <MovieList movies={movies}/>



            </div>
        </>
    )
}
export default Home;