import React from "react";
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const TrailerView = () => {

    const [playVideo, setPlayVideo] = useState();
    const [cast, setCast] = useState([]);




    // get the trailer id from all the components
    const { id, title, overview } = useParams();

    // usefeffect for cast details
    useEffect(() => {
        const actualfetch = async () => {
            const casturl = `https://api.themoviedb.org/3/movie/${id}/credits?api_key=5c2d55cf031ba7470b2e93f8b0118807&language=en-US`
            const fetchcatchurl = await axios.get(casturl)
            const response = fetchcatchurl.data.cast;
            console.log("cast", response);
            setCast(response);
        }
        actualfetch();
    }, [])

    // fetching api by passing id to the api 
    useEffect(() => {
        // actual fetching using function for simplicity
        const Trailer = async () => {
            const trailerUrl = `https://api.themoviedb.org/3/movie/${id}/videos?api_key=5c2d55cf031ba7470b2e93f8b0118807`;
            const response = await axios.get(trailerUrl);
            const re = await response.data.results;
            console.log("playVideo", re);
            const videoDetails = re.map((video) => {
                return `${video.key}`
            })

            setPlayVideo(videoDetails);
            console.log("videoDetails", videoDetails);
        }
        Trailer();

    }, [id])



    return (
        <>
            <h1 className="textcolor">MOVIE NAME: {id} {title} </h1>
            <div>
                {playVideo && playVideo.map((video) => {
                    return (
                        <iframe className="embed-responsive-item ms-5 object-fit-cover" key={video}
                            width="560" height="315" src={`https://www.youtube.com/embed/${video}`} title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
                    )

                })}
                <h1 className="textcolor mt-5 w-5">MOVIE OVERVIEW : {overview}</h1>
             <div className="">
                <div className="row">
                      {cast && cast.map((actor) => {
                   return (
                       <div className="ccol-12 col-sm-6 col-md-4 col-lg-3 mb-4 d-flex justify-content-center">
                        <div className="card " style={{ width: "18rem" }} key={actor.id}>
                           <img src={`https://image.tmdb.org/t/p/w500${actor.profile_path}`} className="card-img-top" alt={actor.name} />
                           <div className="card-body">
                               <h5 className="card-title">{actor.name}</h5>
                               <p className="card-text">Character: {actor.character}</p>
                           </div>
                       </div>
                       </div>
                   )
               })}
                </div>
             </div>
            </div>
        </>
    )
}

export default TrailerView;