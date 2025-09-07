document.addEventListener("DOMContentLoaded", () => {
    const buttons = document.querySelectorAll(".toggle-btn");
    const slider = document.querySelector(".slider");
    const selectedLabel = document.getElementById("selected");
  
    function setActive(index) {
      // update button states
      buttons.forEach((btn, i) => {
        btn.classList.toggle("active", i === index);
      });
  
      // move slider
      slider.style.transform =(`translateX(${index * 100}%`);
  
      // update label
      if (selectedLabel) {
        selectedLabel.textContent = "Selected: " + buttons[index].dataset.value;
      }
    }
  
    // add event listeners
    buttons.forEach((btn, i) => {
      btn.addEventListener("click", () => setActive(i));
    });
  
    // default position
    setActive(0);
  });



  // Wait for the document to be fully loaded before running the script
document.addEventListener('DOMContentLoaded', () => {

  // Get the form element by its ID
  const form = document.getElementById('userInfoForm');

  // Add an event listener for the 'submit' event
  form.addEventListener('submit', (event) => {
      // Prevent the default form submission behavior (which reloads the page)
      event.preventDefault();

      // Get the values from the input fields
      const username = document.getElementById('username').value;
      const description = document.getElementById('description').value;

      // Create an object with the collected data
      const formData = {
          username: username,
          description: description
      };

      // For demonstration, log the captured data to the console
      console.log('Form Submitted!');
      console.log(formData);

      // You can also show an alert to the user
      alert(`Thank you, ${username}! Your form has been submitted.`);
      
      // Optional: Reset the form fields after submission
      form.reset();
  });

});





const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const question = item.querySelector('.faq-question');

  question.addEventListener('click', () => {
    item.classList.toggle('active');
  });
});