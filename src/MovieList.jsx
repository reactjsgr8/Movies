import MovieCared from "./MovieCard";

function MovieList({movies}){

    if(movies.length===0){
        console.log(movies);
        return <p>Not Found</p>
    }
    return (

        <>
            <div className="movie-list">
                {
                    movies.map((movie)=>(
                        <MovieCared  key={movie.imdbID} movie={movie}/>    
                    ))
                }
                
            </div>
        </>

    )
}
export default MovieList;