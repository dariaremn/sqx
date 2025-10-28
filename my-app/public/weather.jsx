import React from "react";

function Weather({ temperature }) {
  let message;

  if (temperature > 20) {
    message = "На вулиці тепло";
  } else {
    message = "На вулиці прохолодно";
  }

  return (
    <div>
      <h2>Погода</h2>
      <p>{message}</p>
    </div>
  );
}

export default Weather;