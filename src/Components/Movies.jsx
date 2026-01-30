function Movies() {
  const movies = [
    {
      id: 1,
      title: "Inception",
      image: "https://m.media-amazon.com/images/I/51v5ZpFyaFL._AC_.jpg",
    },
    {
      id: 2,
      title: "Interstellar",
      image: "https://ik.imagekit.io/aecmogrnn/interstellar.jpg",
    },
    {
      id: 3,
      title: "The Dark Knight",
      image: "https://ik.imagekit.io/aecmogrnn/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_FMjpg_UX1000_.jpg",
    },
  ];
  return (
    <div style={{ padding: "24px" }}>
      <h1>Movies</h1>
      <p>This page shows a list of movies.</p>

      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        {movies.map((movie) => (
          <div key={movie.id} style={{ width: "150px" }}>
            <img
              src={movie.image}
              alt={movie.title}
              style={{ width: "100%", borderRadius: "6px" }}
            />
            <h4 style={{ marginTop: "8px" }}>{movie.title}</h4>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Movies;
