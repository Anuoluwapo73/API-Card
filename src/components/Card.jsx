import React from "react";

const Card = ({ data }) => {
  return (
    <>
      <div className="container">
        <div className="header">
          <img src="" alt="" />
          <div className="header-texts">
            <h3>{data.name}</h3>
            <p>{data.email}</p>
          </div>
        </div>
        <div className="pro">Progress: 0%</div>
        <hr/>

        <div className="sub-div">
          <span>
            <strong>Guild </strong>
            <p>Summer Green Brotherhood</p>
          </span>
          <span>
            <strong>
              Current <br />
              Track
            </strong>
            <p>
              Software Development
              <br />
              Bootcamp
            </p>
          </span>
          <span>
            <strong>Start Date </strong>
            <p>13th October, 2025</p>
          </span>
        </div>
      </div>
    </>
  );
};

export default Card;
