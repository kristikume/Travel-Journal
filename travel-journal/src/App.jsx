import Header from "./components/Header";
import Entry from "./components/Entry";
import data from "./data.js";

console.log(data);
function App() {
  //new way to add props of objects (when props have the same name as obj data):
  const entryData = data.map((entry) => {
    return <Entry key={entry.id} {...entry} />;
  });

  /* larger way to add props do this:
  const entryData = data.map(
    ({ id, img, title, country, googleMapsLink, dates, text }) => {
      return (
        <Entry
          img={img}
          key={id}
          title={title}
          country={country}
          googleMapsLink={googleMapsLink}
          dates={dates}
          text={text}
        />
      );
    },
  );
  */
  return (
    <>
      <Header />
      <main className="container">{entryData}</main>
    </>
  );
}

export default App;
