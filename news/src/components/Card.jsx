const Card = ({ data }) => {

  const readMore = (url) => {
    window.open(url, "_blank");
  };

  return (
    <div className="cardContainer">
      {data?.map((curItem, index) => {
        if (!curItem.urlToImage) {
          return null;
        } else{
          return (
          <div className="card" key={index}>
            <img src={curItem.urlToImage} alt="news" />

            <div className="cardContent">
              <p className="title" onClick={() => window.open(curItem.url)}>{curItem.title}</p>

              <p>{curItem.description}</p>
              <button onClick={() => window.open(curItem.url)}>
                Read More
              </button>
            </div>
          </div>
        );

        }
        
      })}
    </div>
  );
};

export default Card;


