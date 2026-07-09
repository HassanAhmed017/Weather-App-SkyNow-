import { useState } from "react";
import { Field } from "./ui/field";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import searchIcon from "../src/assets/icon-search.svg";
import "../styles/hero.css";

const Hero = ({ onSearch, searchInput, setSearchInput, loading, searchHistory, onRemoveFromHistory, onSelectHistory }) => {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className="hero">
      <h1 className="hero-title">How's the sky looking today?</h1>
      <form onSubmit={onSearch} className="hero-form">
        <Field orientation="horizontal" className="hero-search">
          <div className="input-wrapper">
            <img src={searchIcon} alt="search" className="search-icon" />
            <Input
              className="hero-input"
              type="search"
              placeholder="Search for a city..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setTimeout(() => setIsFocused(false), 200)}
            />
            {isFocused && searchHistory.length > 0 && (
              <div className="search-history-dropdown">
                {searchHistory.map((search, index) => (
                  <div
                    key={index}
                    className="search-history-row"
                  >
                    <span
                      className="search-history-item"
                      onClick={() => {
                        onSelectHistory(search);
                        setIsFocused(false);
                      }}
                    >
                      {search}
                    </span>
                    <button
                      type="button"
                      className="search-history-remove"
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemoveFromHistory(search);
                      }}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
          <Button className="hero-button" type="submit" disabled={loading}>
            {loading ? "Searching..." : "Search"}
          </Button>
        </Field>
      </form>
    </div>
  );
};

export default Hero;
