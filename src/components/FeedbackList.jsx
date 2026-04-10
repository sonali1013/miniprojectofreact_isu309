const FeedbackList = ({ items }) => {
  return (
    <section className="feedback-card">
      <h2>Feedback History</h2>
      
      {/* If there are no items, show a simple message. Otherwise, display the list. */}
      {items.length === 0 ? (
        <p>No feedback submitted yet.</p>
      ) : (
        <ul className="feedback-list">
          {/* Loop through each feedback item and render it */}
          {items.map((item) => (
            <li key={item.createdAt}>
              <div className="feedback-meta">
                {/* Display the user's name and email */}
                <strong>{item.name}</strong> <span>{item.email}</span>
              </div>
              <div className="feedback-rating">
                {/* Render the stars based on the given rating */}
                {[...Array(item.rating)].map((_, index) => (
                  <span key={index} className="feedback-star" aria-hidden="true">★</span>
                ))}
                {/* Show the numeric rating value */}
                <span className="feedback-rating-value">{item.rating} / 5</span>
              </div>
              {/* Display the actual feedback comment */}
              <p>{item.comments}</p>
              {/* Show the date and time when it was submitted */}
              <time>{new Date(item.createdAt).toLocaleString()}</time>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default FeedbackList;
