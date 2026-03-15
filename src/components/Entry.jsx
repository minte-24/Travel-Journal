export default function Entry(probs){
  
  return (
    <article className="journal-entry">
      <div className="main-img-container">
        <a href={probs.img.src}>
          <img src={probs.img.src} alt={probs.img.alt} className="main-img"/>
        </a>
      </div>
      
      <div className="info-container">
        <p>
           <img src="src/assets/marker.png" alt="map marker icon" id="marker-icon"/>
           <span>{probs.country}</span>
           <a href={probs.googleMapLink}>View on Google</a>
        </p>
        <h2>{probs.title}</h2>
        <p>{probs.date}</p>
        <p>{probs.text}</p>
      </div>
    </article>
  )
}