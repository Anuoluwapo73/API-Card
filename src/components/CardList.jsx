import React, { useEffect, useState } from "react";
import Card from "./Card";

const CardList = () => {
  const [data, setData] = useState("");

  useEffect(() => {
    async function fetchData() {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );
      const result = await response.json();
      console.log(result);
      setData(result);
    }
    fetchData();
  }, []);
  return (
    <>
      <div className="big-cont">
        {data.length === 0 ? (
          <p>Loading...</p>
        ) : (
          <div  className="cardlist-div">
            {data.map((item) => (
              <Card data={item} />
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default CardList;
