/**
 * Simulates an API call to submit feedback.
 * @param {Object} feedback - The feedback data to be submitted.
 * @returns {Promise} A promise that resolves after a short delay.
 */
export async function submitFeedback(feedback) {
  return new Promise((resolve) => {
    // Wait for 400 milliseconds before resolving to mimic network delay
    setTimeout(() => {
      resolve();
    }, 200);
  });
}
