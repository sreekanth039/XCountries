import React, { useEffect, useState } from "react";
import "./cardStyles.css";

const Card = () => {
  let [countries, setCountries] = useState([]);

  useEffect(() => {
    const getCountries = async () => {
      try {
        const fetchData = await fetch(
          "https://xcountries-backend.labs.crio.do/all"
        );
        const response = await fetchData.json();
        setCountries(response);
      } catch (error) {
        console.error("Error fetching data: ", error);
      }
    };
    getCountries();
  }, []);

  return (
    <div className="container">
      {countries.map((countries) => {
        return (
          <div className="countryCard">
            <div className="countryFlag">
              <img src={countries.flag} alt={countries.abbr} />
            </div>
            <div className="countryName">{countries.name}</div>
          </div>
        );
      })}
    </div>
  );
};

export default Card;
