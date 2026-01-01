document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  const successToast = document.getElementById('success-toast');

  // Helper to toggle error visibility and ARIA states
  const setError = (element, isError) => {
    // Find parent group. For Radios, it might be the Fieldset, but the error msg is inside the fieldset
    const container = element.closest('.form-group') || element.closest('fieldset');
    const errorMsg = container.querySelector('.error-msg');
    
    if (isError) {
      container.classList.add('error');
      element.setAttribute('aria-invalid', 'true');
      if (errorMsg) errorMsg.setAttribute('aria-hidden', 'false');
    } else {
      container.classList.remove('error');
      element.setAttribute('aria-invalid', 'false');
      if (errorMsg) errorMsg.setAttribute('aria-hidden', 'true');
    }
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isFormValid = true;
    let firstErrorInput = null;

    // 1. Text Inputs
    ['firstName', 'lastName', 'message'].forEach(id => {
      const input = document.getElementById(id);
      if (!input.value.trim()) {
        setError(input, true);
        isFormValid = false;
        if (!firstErrorInput) firstErrorInput = input;
      } else {
        setError(input, false);
      }
    });

    // 2. Email
    const emailInput = document.getElementById('email');
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailPattern.test(emailInput.value.trim())) {
      setError(emailInput, true);
      isFormValid = false;
      if (!firstErrorInput) firstErrorInput = emailInput;
    } else {
      setError(emailInput, false);
    }

    // 3. Query Type (Radio)
    const queryChecked = document.querySelector('input[name="queryType"]:checked');
    const queryGroup = document.querySelector('.query-group');
    const queryInputs = document.querySelectorAll('input[name="queryType"]');

    if (!queryChecked) {
      queryGroup.classList.add('error');
      queryInputs.forEach(input => input.setAttribute('aria-invalid', 'true'));
      isFormValid = false;
      if (!firstErrorInput) firstErrorInput = queryInputs[0];
    } else {
      queryGroup.classList.remove('error');
      queryInputs.forEach(input => input.setAttribute('aria-invalid', 'false'));
    }

    // 4. Consent (Checkbox)
    const consentInput = document.getElementById('consent');
    if (!consentInput.checked) {
      setError(consentInput, true);
      isFormValid = false;
      if (!firstErrorInput) firstErrorInput = consentInput;
    } else {
      setError(consentInput, false);
    }

    // 5. Submit
    if (isFormValid) {
      successToast.classList.remove('hidden');
      form.reset();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      
      // Accessibility: move focus to toast so screen reader reads it
      successToast.focus();

      setTimeout(() => {
        successToast.classList.add('hidden');
      }, 5000);
    } else {
      // Focus first error for accessibility
      if (firstErrorInput) firstErrorInput.focus();
    }
  });
});