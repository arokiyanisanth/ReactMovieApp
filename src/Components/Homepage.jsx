import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Homepage = () => {
    const [tamilMovies, setTamilMovies] = useState();
    const [discoverData, setDiscoverData] = useState();
    const [playVideo, setPlayVideo] = useState([]);
    useEffect(() => { handleUrl() }, []);
    useEffect(() => { handleTamil() }, []);
    // api fetching for discover movies
    const handleUrl = async () => {
        const discoverUrl = 'https://api.themoviedb.org/3/discover/movie?&include_adult=false&api_key=5c2d55cf031ba7470b2e93f8b0118807';
        const response = await axios.get(discoverUrl);
        const re = response.data.results;
        const arryOfSix = re.slice(0, 12);
        setDiscoverData(arryOfSix);
    }
    // api fetching for tamil movies
    const handleTamil = async () => {
        const tamilUrl = 'https://api.themoviedb.org/3/discover/movie?&include_adult=false&api_key=5c2d55cf031ba7470b2e93f8b0118807&with_original_language=ta';
        const response = await axios.get(tamilUrl);
        const re = await response.data.results;
        setTamilMovies(re);
    }

    // function to handle the trailer button(disabled)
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
            const youtubeUrl = `https://www.youtube.com/watch?v=${videoDetails}`;
            window.open(youtubeUrl, '_blank');
        }

    }



    return (
        <>
            <h1 className="textcolor textsize">
                Discover
            </h1>
            {/* english movies */}
            <div className="container width">
                <div className="row">
                    {discoverData && discoverData.map((data, index) => (
                        <div className="col-4 col-sm-6 col-md-4 col-lg-3 mb-4 d-flex justify-content-center" key={index}>
                            <div class="card " style={{ width: '18rem' }} key={index}>
                                <img src={`https://image.tmdb.org/t/p/original${data.poster_path}`} class="card-img-top" alt={data.original_title} />
                                <div class="card-body d-flex flex-column justify-content-between">
                                    <h5 class="card-title text-center"><strong>Movie Name:</strong> {data.original_title}</h5>
                                    <p class="card-text">{data.title}</p>
                                    <p className="card-text"><strong>Release Date:</strong>  {data.release_date}</p>
                                    <p className="card-text"><strong>Ratings:</strong>  {data.vote_average}</p>
                                   {/* <Link to={`/trailer/${data.id}`} > <input type="button" className="btn btn-primary text-center " value="Watch Trailer" onClick={() => handleTrailerClick(data.id)} /></Link> */}
                                    <Link to={`/trailer/${data.id}/${data.original_title}/${data.overview}`} className="text-center" > <input type="button" className="btn btn-primary text-center " value="Watch Trailer"  /></Link>
                                </div>

                            </div>
                        </div>

                    ))}
                </div>

            </div>

            {/* tamil movies */}
            <h1 className="textcolor textsize">TAMIL MOVIES</h1>

            {/* tamil movies */}
            <div className="container width">
                <div className="row">
                    {tamilMovies && tamilMovies.map((data, index) => (
                        <div className="col-4 col-sm-6 col-md-4 col-lg-3 mb-4 d-flex justify-content-center" key={index}>
                            <div class="card h-100 d-flex flex-column " style={{ width: '18rem' }} key={index}>
                                <img src={`https://image.tmdb.org/t/p/original${data.poster_path}`} class="card-img-top" alt={data.original_title} />
                                <div class="card-body d-flex flex-column justify-content-between ">
                                    <h5 class="card-title text-center">{data.original_title}</h5>
                                    <p class="card-text"><strong>Movie Name:</strong> {data.title}</p>
                                    <p className="card-text"><strong>Release Date:</strong>  {data.release_date}</p>
                                    <p className="card-text"><strong>Ratings:</strong>  {data.vote_average}</p>

                                    {/* <input type="button" className="btn btn-primary text-center" value="Watch Trailer" onClick={() => handleTrailerClick(data.id)} /> */}
                                    <Link to={`/trailer/${data.id}/${data.original_title}/${data.overview}`}  className="text-center"> <input type="button" className="btn btn-primary text-center " value="Watch Trailer"  /></Link>

                                </div>

                            </div>
                        </div>

                    ))}
                </div>

            </div>


        </>
    )
}
export default Homepage;