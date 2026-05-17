import "./App.css";

function App() {

  // Variable Biodata
  const nama = "Yopi Aditia Ramadan";
  const pekerjaan = "Frontend Developer";
  const tanggalLahir = new Date("2002-11-20");

  // Film Favorite
  const favoriteMovies = [
    "Avengers Endgame",
    "Interstellar",
    "The Dark Knight"
  ];

  // Function Zodiac
  const cekZodiac = () => {
    const month = tanggalLahir.getMonth() + 1;
    const day = tanggalLahir.getDate();

    let zodiac = "";

    if ((month == 1 && day >= 20) || (month == 2 && day <= 18)) {
      zodiac = "Aquarius";
    } else if ((month == 2 && day >= 19) || (month == 3 && day <= 20)) {
      zodiac = "Pisces";
    } else if ((month == 3 && day >= 21) || (month == 4 && day <= 19)) {
      zodiac = "Aries";
    } else if ((month == 4 && day >= 20) || (month == 5 && day <= 20)) {
      zodiac = "Taurus";
    } else if ((month == 5 && day >= 21) || (month == 6 && day <= 20)) {
      zodiac = "Gemini";
    } else if ((month == 6 && day >= 21) || (month == 7 && day <= 22)) {
      zodiac = "Cancer";
    } else if ((month == 7 && day >= 23) || (month == 8 && day <= 22)) {
      zodiac = "Leo";
    } else if ((month == 8 && day >= 23) || (month == 9 && day <= 22)) {
      zodiac = "Virgo";
    } else if ((month == 9 && day >= 23) || (month == 10 && day <= 22)) {
      zodiac = "Libra";
    } else if ((month == 10 && day >= 23) || (month == 11 && day <= 21)) {
      zodiac = "Scorpio";
    } else if ((month == 11 && day >= 22) || (month == 12 && day <= 21)) {
      zodiac = "Sagittarius";
    } else {
      zodiac = "Capricorn";
    }

    alert(`Zodiac kamu adalah ${zodiac}`);
  };

  return (
    <div className="container">

      <div className="card">
        <h1>Perkenalan Diri</h1>

        <p><strong>Nama:</strong> {nama}</p>
        <p><strong>Pekerjaan:</strong> {pekerjaan}</p>
        <p><strong>Tanggal Lahir:</strong> {tanggalLahir.toDateString()}</p>

        <button onClick={cekZodiac}>
          Cek Zodiac
        </button>

        <h2>3 Film Favorite</h2>

        <ul>
          {favoriteMovies.map((movie, index) => (
            <li key={index}>{movie}</li>
          ))}
        </ul>

      </div>

    </div>
  );
}

export default App;