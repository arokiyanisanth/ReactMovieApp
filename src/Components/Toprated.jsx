import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";


const Toprated=()=>{
     const [TrendingData, setTrendingData] = useState();
    const [playVideo, setPlayVideo] = useState([]);
    useEffect(()=>{handleUrl()},[])



    // api fetching functiopn
    const handleUrl= async()=>{
        const upcomingUrl='https://api.themoviedb.org/3/movie/top_rated?&include_adult=false&api_key=5c2d55cf031ba7470b2e93f8b0118807';
        const response=await axios.get(upcomingUrl);
        const re= await response.data.results;
        setTrendingData(re);
    }

    // function to handle the trailer button(youtube button currently commented)
    const handleTrailerClick = async (id) => {
        console.log(`Watch trailer for movie with id: ${id}`);
        const trailerUrl = `https://api.themoviedb.org/3/movie/${id}/videos?&include_adult=false&api_key=5c2d55cf031ba7470b2e93f8b0118807`;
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
    return(
        <>
        <h1 className="textcolor">top rated</h1>
             <div className="container width">
        <div className="row">
            {TrendingData && TrendingData.map((data, index) => (
                        <div className="col-4 col-sm-6 col-md-4 col-lg-3 mb-4 d-flex justify-content-center" key={index}>
                            <div class="card " style={{ width: '18rem' }} key={index}>
                                <img src={`https://image.tmdb.org/t/p/original${data.poster_path}`} class="card-img-top" alt={data.original_title} />
                                <div class="card-body d-flex flex-column justify-content-between">
                                    <h5 class="card-title">{data.original_title}</h5>
                                    <p class="card-text">{data.title}</p>
                                     <p className="card-text"><strong>Release Date:</strong>  {data.release_date}</p>
                                    <p className="card-text"><strong>Ratings:</strong>  {data.vote_average}</p>
                                    {/* <input type="button" className="btn btn-primary text-center " value="Watch Trailer" onClick={() => handleTrailerClick(data.id)} /> */}
                                     <Link to={`/trailer/${data.id}/${data.original_title}/${data.overview}`} className="text-center" > <input type="button" className="btn btn-primary text-center " value="Watch Trailer"  /></Link>
                                    

                                </div>

                            </div>
                            </div>

                ))}
        </div>

        </div>
        </>
    )
}
export default Toprated;