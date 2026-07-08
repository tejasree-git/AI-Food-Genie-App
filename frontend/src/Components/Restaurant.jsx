import React, { useState } from "react";
import { Link } from "react-router-dom";

const Restaurant = ({ restaurant }) => {
  const [showAI, setShowAI] = useState(false);

  const rating = restaurant.ratings || 0;

  return (
    <div className="col-12 my-3">
      <div className="card restaurant-card p-3">

        <Link to={`/eats/stores/${restaurant._id}/menus`}>
          <img
            className="restaurant-image"
            src={
              restaurant.images?.[0]?.url ||
              "https://via.placeholder.com/400x250"
            }
            alt={restaurant.name}
          />
        </Link>


        <div className="restaurant-info">

          <h4>{restaurant.name}</h4>

          <p className="rest_address">
            📍 {restaurant.address}
          </p>


          {/* Rating */}
          <div className="ratings">

            <div className="rating-outer">

              <div
                className="rating-inner"
                style={{
                  width: `${Math.min(
                    (rating / 5) * 100,
                    100
                  )}%`,
                }}
              ></div>

            </div>

            <span>
              ({restaurant.numOfReviews || 0} Reviews)
            </span>

          </div>


          {/* AI Review Button */}
          <button
            className="ai-btn"
            onClick={() => setShowAI((prev) => !prev)}
          >
            {showAI
              ? "➖ Hide AI Summary"
              : "💬 View AI Review Summary"}
          </button>


        </div>



        {/* AI Review Section */}
        {showAI && (

          <div className="ai-insights-box">

            {restaurant.reviewSentiment ? (

              <>

                <div className="ai-status">

                  Review Summary :
                  <strong>
                    {" "}
                    😊 {restaurant.reviewSentiment}
                  </strong>

                </div>


                <ul>

                  {
                    restaurant.reviewSummaryBullets?.length > 0
                    ?
                    restaurant.reviewSummaryBullets.map(
                      (point,index)=>(
                        <li key={index}>
                          {point}
                        </li>
                      )
                    )
                    :
                    <li>
                      No summary points available
                    </li>
                  }

                </ul>



                <div className="mentions">

                  {
                    restaurant.reviewTopMentions?.map(
                      (item,index)=>(
                        <span
                          key={index}
                          className="mention-tag"
                        >
                          #{item}
                        </span>
                      )
                    )
                  }

                </div>

              </>


            ) : (

              <div className="ai-status">
                🤖 No AI review summary available.
              </div>

            )}

          </div>

        )}


      </div>
    </div>
  );
};


export default Restaurant;