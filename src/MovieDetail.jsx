import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function MovieDetail(){
    const {id}=useParams();
    const [movie,setMovie]=useState('');

    useEffect(()=>{
        async function getMovie(){
            const res=await fetch(`http://www.omdbapi.com/?apikey=2a4651aa&i=${id}`)
            const data=await res.json();
            console.log(data);
            setMovie(data)
        }
        getMovie()
    },[id])
    return (
        <div className="movie-detail">
		<h2>{movie.Title}</h2>
		<img alt={movie.Title} src={movie.Poster} />
		<p><strong>Genre:</strong> {movie.Genre}</p>
		<p><strong>Released:</strong> {movie.Released}</p>
		<p><strong>Plot:</strong> {movie.Plot}</p>
	</div>
    )
}
export default MovieDetail;