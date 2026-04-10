
import { useEffect, useState } from 'react';
import FeedbackForm from './components/FeedbackForm';
import FeedbackList from './components/FeedbackList';
import { submitFeedback } from './actions/feedback';

const App = () => {
  // State to hold the list of all submitted feedback items
  const [feedbackItems, setFeedbackItems] = useState([]);

  // When the app first loads, restore any previously saved feedback from local storage
  useEffect(() => {
    const saved = localStorage.getItem('smart-feedback-items');
    if (saved) {
      setFeedbackItems(JSON.parse(saved));
    }
  }, []);

  // Whenever the feedback list changes, persist the updated list to local storage
  useEffect(() => {
    localStorage.setItem('smart-feedback-items', JSON.stringify(feedbackItems));
  }, [feedbackItems]);

  // This is the "action" function passed to the form.
  // React 19 calls it when the form is submitted.
  // It receives the current state and the FormData (native browser form object).
  const feedbackAction = async (prevState, formData) => {
    // Build the feedback object from the form fields
    const feedback = {
      name: formData.get('name').trim(),
      email: formData.get('email').trim(),
      rating: Number(formData.get('rating')),
      comments: formData.get('comments').trim(),
      createdAt: new Date().toISOString(),
    };

    try {
      // Call the simulated API to submit feedback
      await submitFeedback(feedback);

      // On success, prepend the new feedback item to the top of the list
      setFeedbackItems((current) => [feedback, ...current]);

      // Return 'success' as the new form state
      return 'success';
    } catch (error) {
      // Return 'error' as the new form state if something went wrong
      return 'error';
    }
  };

  return (
    <div className="app-shell">
      {/* Application header */}
      <header className="app-header">
        <h1>iServeU React Training Feedback</h1>
        <p>Share your feedback with a rating and see it immediately in the list below.</p>
      </header>

      {/* Main content: the submission form and the list of past feedback */}
      <main>
        <FeedbackForm action={feedbackAction} />
        <FeedbackList items={feedbackItems} />
      </main>
    </div>
  );
};

export default App;
