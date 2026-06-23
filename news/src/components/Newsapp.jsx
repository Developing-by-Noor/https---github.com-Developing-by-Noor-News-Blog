import React, { useEffect, useState } from 'react'
import Card from './Card'



const Newsapp = () => {
  const [search, setSearch] = useState("india");
  const [newsData, setNewsData] = useState((null))
  const API_KEY = "318234658b1743a689e7bde4c91e27a6";

  const getData = async () => {
    const response = await fetch(
  `https://newsapi.org/v2/everything?q=${search}&apiKey=${API_KEY}`
);
    const jsonData = await response.json();
    console.log(jsonData.articles);
    setNewsData(jsonData.articles);
  }

  useEffect(() => {
    getData();
  }, [])

  const handleInput = (e) => {
    console.log(e.target.value);
    setSearch(e.target.value);
  }
  const userInput = (e) => {
    setSearch(e.target.value);
  }

  return (
    <div>
      <nav>
        <div>
          <h1>Trendy News</h1>
        </div>
        <ul>
          <a href="">All News</a>
          <a href="">Trending</a>
        </ul>
        <div className='searchBar'>
          <input type="text" placeholder='Search News' value={search} onChange={handleInput} />
          <button onClick={getData}>Search</button>
        </div>

      </nav>
      <div>
        <p className='head'>Stay Update with TrendyNews</p>
      </div>

      <div className="categoryBtn">
        <button onClick={userInput} value={"Sports"}>Sports</button>
        <button onClick={userInput} value={"Politics"}>Politics</button>
        <button onClick={userInput} value={"Entertainment"}>Entertainment</button>
        <button onClick={userInput} value={"Health"}>Health</button>
        <button onClick={userInput} value={"Fitness"}>Fitness</button>
      </div>


      <div>
        {newsData?  <Card data={newsData} /> : null}
       
      </div>

    </div>
  )
}

export default Newsapp

