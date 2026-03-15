import Entry from "./components/Entry"
import Header from "./components/Header"
import data from "./data.js"

export default function App(){

const entryElement = data.map((entry) => {
  return (
    <Entry
        key = {entry.id} 
        img ={entry.image}
        googleMapLink = {entry.googleMapsLink}
        country = {entry.country}
        title = {entry.title}
        date = {entry.date}
        text = {entry.text}
    />
  )
})
  return (
    <>
      <Header />
      <main className="container">
          {entryElement}
      </main>
    </>
  )
}