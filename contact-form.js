document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');
  const showFeedback = (message, type) => {
    if (!feedback) return;
    clearTimeout(feedback._hideTimer);
    clearTimeout(feedback._removeTimer);
    feedback.textContent = message;
    feedback.className = `form-feedback ${type}`;
    feedback.style.display = 'block';
    feedback.style.opacity = '0';
    feedback.style.transform = 'translateX(-50%) translateY(-20px)';

    requestAnimationFrame(() => {
      feedback.style.transition = 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
      feedback.style.opacity = '1';
      feedback.style.transform = 'translateX(-50%) translateY(0)';
    });

    feedback._hideTimer = window.setTimeout(() => {
      feedback.style.opacity = '0';
      feedback.style.transform = 'translateX(-50%) translateY(-20px)';
      feedback._removeTimer = window.setTimeout(() => { feedback.style.display = 'none'; }, 500);
    }, 5000);
  };

  if (form) {
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const formData = new FormData(form);
      const name = formData.get('name');
      const email = formData.get('email');
      const message = formData.get('message');

      if (!name || !email || !message) {
        showFeedback('Please fill in all required fields.', 'error');
        return;
      }

      const submitButton = form.querySelector('button[type="submit"]');
      const originalLabel = submitButton.innerHTML;
      submitButton.disabled = true;
      submitButton.innerHTML = '<span>Sending...</span><i class="fas fa-spinner fa-spin ml-2"></i>';

      try {
        const response = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: formData });
        const result = await response.json();
        if (!response.ok || !result.success) throw new Error(result.message || 'Submission failed');
        showFeedback(`Thanks ${name}! Your message has been sent successfully.`, 'success');
        form.reset();
      } catch (error) {
        console.error('Form submission error:', error);
        showFeedback('Something went wrong. Please try again later.', 'error');
      } finally {
        submitButton.disabled = false;
        submitButton.innerHTML = originalLabel;
      }
    });
  }

  const downloadButton = document.getElementById('downloadCV');
  if (downloadButton) downloadButton.addEventListener('click', () => showFeedback('CV download started.', 'success'));
});
