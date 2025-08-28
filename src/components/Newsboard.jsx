import { useEffect, useState } from "react";
import Newsitem from "./Newsitem";


export default function Newsboard({category}){
    const [artical,setartical]=useState([]);


    useEffect(()=>{
        const URL=`https://newsapi.org/v2/top-headlines?country=us&category=${category}&apiKey=${import.meta.env.VITE_API_KEY}`;

        fetch(URL).then(response=>response.json()).then(data=>setartical(data.articles));

    },[category]);


    return (
        <div>
            <h2 className="text-center">Latest  <span className="badge bg-danger ">News</span></h2>

            {artical.map((news,index)=>{
                return <Newsitem key={index} title={news.title} description={news.description} src={news.urlToImage} url={news.url}/>

            })}
        </div>
    );
}