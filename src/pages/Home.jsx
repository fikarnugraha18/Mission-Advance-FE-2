import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import MovieRow from "../components/MovieRow";
import ContinueWatchSection from "../components/ContinueWatchSection";
import Footer from "../components/Footer";

import {
  fetchContinue,
  fetchTop,
  fetchTrending,
  fetchNew,
  createContinue,
  deleteContinue,
  updateContinue,
} from "../api/api";

import {
  setContinueMovies,
  addContinueMovie,
  deleteContinueMovie,
  updateContinueMovie,
} from "../state/redux/continueSlice";

export default function Home() {
  const dispatch = useDispatch();


  const continueMovies = useSelector(
    (state) => state.continue.continueMovies
  );

  const [topMovies, setTopMovies] = useState([]);
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [newMovies, setNewMovies] = useState([]);

  useEffect(() => {
    fetchContinue().then((data) =>
      dispatch(setContinueMovies(data))
    );

    fetchTop().then(setTopMovies);
    fetchTrending().then(setTrendingMovies);
    fetchNew().then(setNewMovies);
  }, [dispatch]);

  const handleAddContinue = async () => {
    const newMovie = await createContinue({
      title: "TEST MOVIE",
      image:
        "https://media.themoviedb.org/t/p/w600_and_h900_face/r2J02Z2OpNTctfOSN1Ydgii51I3.jpg",
      rating: "4.5/5",
      progress: 10,
      trailer: "https://www.youtube.com/embed/d96cjJhvlMA",
    });

    dispatch(addContinueMovie(newMovie));
  };

  const handleDeleteContinue = async (id) => {
    await deleteContinue(id);
    dispatch(deleteContinueMovie(id));
  };

  const handleUpdateContinue = async (id, data) => {
    const updated = await updateContinue(id, data);
    dispatch(updateContinueMovie(updated));
  };

  return (
    <main className="main-container">
      <Navbar />
      <Hero />

      <button style={{ margin: 20 }} onClick={handleAddContinue}>
        + Add Continue Watching
      </button>

      <ContinueWatchSection
        title="Melanjutkan Tonton Film"
        movies={continueMovies}
        onDelete={handleDeleteContinue}
        onUpdate={handleUpdateContinue}
      />

      <MovieRow title="Top Rating" movies={topMovies} />
      <MovieRow title="Trending" movies={trendingMovies} />
      <MovieRow title="Rilis Baru" movies={newMovies} />

      <Footer />
    </main>
  );
}
