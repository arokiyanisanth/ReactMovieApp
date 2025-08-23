import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";


const Searchbar = ({ name }) => {
    //const [searchTerm, setSearchTerm] = useState(name);
    const [searchResults, setSearchResults] = useState([]);
    const [playVideo, setPlayVideo] = useState([]);

    const SearchUrl = 'https://api.themoviedb.org/3/search/multi?&include_adult=false&api_key=5c2d55cf031ba7470b2e93f8b0118807&query=';
    useEffect(() => { handleUrl() }, [name]);

    const handleUrl = async () => {
        try {
            const response = await axios.get(SearchUrl + name);
            const re = response.data.results;
            console.log("Response:", re);
            setSearchResults(re);
        } catch (e) {
            console.log("error", e);
        }
    }

    // function to handle the trailer button directly in youtube (now disbaled for opning in the react app itself)
    const handleTrailerClick = async (id) => {
        console.log(`Watch trailer for movie with id: ${id}`);
        const trailerUrl = `https://api.themoviedb.org/3/movie/${id}/videos?api_key=5c2d55cf031ba7470b2e93f8b0118807`;
        const response = await axios.get(trailerUrl);
        const re = await response.data.results;

        console.log("playVideo", re);
        const videoDetails = re.map((video) => {
            return `${video.key}`
        })
        setPlayVideo(videoDetails);
        console.log("videoDetails", videoDetails);
        if (videoDetails) {
            const youtubeUrl = `https://www.youtube.com/watch?v=${videoDetails[0]}`;
            window.open(youtubeUrl, '_blank');
        }

    }
    // const handleSearch = (e) => {
    //     setSearchTerm(e.target.value);
    //     console.log("Search Term:", e.target.value);
    // }

    // clear the search list once the movie is clicked
    const handleWatchTrailer = () => {
    setSearchResults([]); 
    
    };

    return (
        <>

            {/* {searchTerm && <h1>{searchTerm}</h1>} */}
           <div className="container width">
            <div className="row"> {
                searchResults && searchResults.map((data, index) => (
                    <div className="col-4 col-sm-6 col-md-4 col-lg-3 mb-4 d-flex justify-content-center " key={index}>

                        <div class="card" style={{ width: '18rem' }} key={index}>
                            <img src={`https://image.tmdb.org/t/p/original${data.poster_path}`} class="card-img-top" alt={data.original_title} />
                            <div class="card-body d-flex justify-content-between flex-column">
                                <h5 class="card-title">{data.original_title}</h5>
                                <p class="card-text">{data.title}</p>
                                <p className="card-text"><strong>Release Date:</strong>  {data.release_date}</p>
                                <p className="card-text"><strong>Ratings:</strong>  {data.vote_average}</p>
                                {/* <input type="button" className="btn btn-primary text-center " value="Watch Trailer" onClick={() => handleTrailerClick(data.id)} /> */}
                                {/* <Link to={`/trailer/${data.id}`} > <input type="button" className="btn btn-primary text-center " value="Watch Trailer"  onWatchTrailer={handleWatchTrailer}/></Link> OLD BUTTON  */}
                                <Link to={`/trailer/${data.id}/${data.original_title}/${data.overview}`} className="text-center"><button className="btn btn-primary text-center" onClick={handleWatchTrailer}>Watch Trailer</button></Link>
                                {/* THE ABOVE BUTTON IS USED TO MAKE TH BUTTON REFRESH AFTER CLICKING THE BUTTON  */}



                            </div>

                        </div>
                    </div>

                ))
            }</div>
           </div>
        </>
    )

}
export default Searchbar;