import { useActionState, useState } from 'react';
import { useFormStatus } from 'react-dom';


const SubmitButton = () => {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending}>
      {pending ? 'Sending...' : 'Submit Feedback'}
    </button>
  );
};


const FeedbackForm = ({ action }) => {

  const [status, formAction] = useActionState(action, null);

  // Local state for the star rating and hover effect (still managed manually
  // because these are purely visual UI states, not form-submission states)
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(null);

  return (
    <section className="feedback-card">
      <h2>Give Your Feedback</h2>

    
      <form action={formAction}>

        <label>
          Name
          <input
            type="text"
            name="name"
            placeholder="Your name"
            required
          />
        </label>

        <label>
          Email
          <input
            type="email"
            name="email"
            placeholder="you@example.com"
            required
          />
        </label>

        <label>
          Rating
          {/* Hidden input carries the actual rating value into FormData */}
          <input type="hidden" name="rating" value={rating} />
          <div className="rating-stars">
            {[1, 2, 3, 4, 5].map((value) => (
              <span
                key={value}
                className={`star ${(hover ?? rating) >= value ? 'filled' : ''}`}
                onClick={() => setRating(value)}
                onMouseEnter={() => setHover(value)}
                onMouseLeave={() => setHover(null)}
                role="button"
                aria-label={`${value} star${value > 1 ? 's' : ''}`}
              >
                ★
              </span>
            ))}
          </div>
        </label>

        <label>
          Comments
          <textarea
            name="comments"
            placeholder="Please share your thoughts about the training..."
            required
          />
        </label>

        {/* SubmitButton automatically becomes disabled while the action is running */}
        <SubmitButton />

        {/* Show a success or error message based on what the action returned */}
        {status === 'success' && (
          <p className="feedback-message success">Thanks! Your feedback was submitted.</p>
        )}
        {status === 'error' && (
          <p className="feedback-message error">Oops! There was a problem sending your feedback.</p>
        )}
      </form>
    </section>
  );
};

export default FeedbackForm;
