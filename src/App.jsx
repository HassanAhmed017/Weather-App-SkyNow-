import { useState, useEffect, useCallback, useRef } from "react";
import Header from "../components/Header.jsx";
import Hero from "../components/Hero.jsx";
import LoadingScreen from "../components/LoadingScreen.jsx";
import Report from "../components/Report.jsx";
import ErrorState from "../components/ErrorState.jsx";
import { loadSearchHistory, saveSearchHistory } from "./utils/searchHistory.js";
import { fetchWeatherFromApi } from "./utils/fetchWeather.js";

const App = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [city, setCity] = useState("Cairo");
  const [searchInput, setSearchInput] = useState("");
  const [units, setUnits] = useState("metric");
  const [searchHistory, setSearchHistory] = useState(loadSearchHistory);
  const fetchControllerRef = useRef(null);

  const updateSearchHistory = useCallback((name) => {
    setSearchHistory((prev) => {
      const updated = [name, ...prev.filter((s) => s !== name)].slice(0, 5);
      saveSearchHistory(updated);
      return updated;
    });
  }, []);

  const runFetch = useCallback(
    (targetCity) => {
      fetchControllerRef.current?.abort();
      const controller = new AbortController();
      fetchControllerRef.current = controller;
      const { signal } = controller;

      setLoading(true);
      setError(null);
      setWeatherData(null);

      fetchWeatherFromApi(targetCity, units, signal)
        .then((data) => {
          setWeatherData(data);
          setLoading(false);
          updateSearchHistory(data.city);
        })
        .catch((err) => {
          if (err.name === "AbortError") {
            return;
          }

          setError(
            err.code === "NOT_FOUND"
              ? err.message
              : "We couldn't connect to the server (API error). Please try again in a few moments.",
          );
          setLoading(false);

          if (import.meta.env.DEV) {
            console.error("Fetch error:", err);
          }
        });
    },
    [units, updateSearchHistory],
  );

  useEffect(() => {
    let cancelled = false;

    fetchControllerRef.current?.abort();
    const controller = new AbortController();
    fetchControllerRef.current = controller;
    const { signal } = controller;

    Promise.resolve().then(() => {
      if (cancelled) {
        return;
      }

      setLoading(true);
      setError(null);
      setWeatherData(null);
    });

    fetchWeatherFromApi(city, units, signal)
      .then((data) => {
        if (cancelled) {
          return;
        }

        setWeatherData(data);
        setLoading(false);
        updateSearchHistory(data.city);
      })
      .catch((err) => {
        if (cancelled || err.name === "AbortError") {
          return;
        }

        setError(
          err.code === "NOT_FOUND"
            ? err.message
            : "We couldn't connect to the server (API error). Please try again in a few moments.",
        );
        setLoading(false);

        if (import.meta.env.DEV) {
          console.error("Fetch error:", err);
        }
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [city, units, updateSearchHistory]);

  const handleSearch = (e) => {
    e.preventDefault();
    const nextCity = searchInput.trim();

    if (!nextCity) {
      return;
    }

    setCity(nextCity);
    setSearchInput("");
  };

  const removeFromHistory = (searchTerm) => {
    setSearchHistory((prev) => {
      const updated = prev.filter((s) => s !== searchTerm);
      saveSearchHistory(updated);
      return updated;
    });
  };

  return (
    <div className="app-shell">
      <Header units={units} setUnits={setUnits} />
      <Hero
        onSearch={handleSearch}
        searchInput={searchInput}
        setSearchInput={setSearchInput}
        loading={loading}
        searchHistory={searchHistory}
        onRemoveFromHistory={removeFromHistory}
        onSelectHistory={(searchTerm) => setCity(searchTerm)}
      />
      {error && !weatherData ? (
        <ErrorState
          message={error}
          city={city}
          onRetry={() => runFetch(city)}
        />
      ) : loading ? (
        <LoadingScreen />
      ) : (
        <Report weatherData={weatherData} error={error} units={units} />
      )}
    </div>
  );
};

export default App;
