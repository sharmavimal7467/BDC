  document.addEventListener("DOMContentLoaded", function () {
    // console.log("function trigger!");
    const scrollToTopContainer = document.querySelector(".scroll-to-top-image");

    scrollToTopContainer.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });




const firstSelect = document.getElementById('firstSelect');
  const secondSelect = document.getElementById('secondSelect');

  const optionsMap = {
    projects: [
      { value: 'proj1', text: 'Project A' },
      { value: 'proj2', text: 'Project B' },
      { value: 'proj3', text: 'Project C' },
    ],
    media: [
      { value: 'media1', text: 'Media X' },
      { value: 'media2', text: 'Media Y' },
    ],
    career: [
      { value: 'career1', text: 'Career Alpha' },
      { value: 'career2', text: 'Career Beta' },
      { value: 'career3', text: 'Career Gamma' },
    ],
  };

  const placeholderMap = {
    projects: "Select Project",
    media: "Select Media",
    career: "Select Career",
  };

  firstSelect.addEventListener('change', () => {
    const selected = firstSelect.value;

    secondSelect.innerHTML = '';

    if (selected && optionsMap[selected]) {
      secondSelect.style.display = 'block';

      const placeholder = document.createElement('option');
      placeholder.textContent = placeholderMap[selected] || 'Select an option';
      placeholder.disabled = true;
      placeholder.selected = true;
      secondSelect.appendChild(placeholder);

      optionsMap[selected].forEach(opt => {
        const option = document.createElement('option');
        option.value = opt.value;
        option.textContent = opt.text;
        secondSelect.appendChild(option);
      });
    } else {
      secondSelect.style.display = 'none';
    }
  });



  const form = document.querySelector(".contant-us-form");
    const submitBtn = form.querySelector("button");

    submitBtn.addEventListener("click", function (e) {
      e.preventDefault();  

      form.querySelectorAll("input").forEach(input => {
        input.value = "";
      });

      form.querySelectorAll("select").forEach(select => {
        select.selectedIndex = 0;
        if (select.id === "secondSelect") {
          select.style.display = "none";
        }
      });
    });

    


     const emailInput = document.getElementById("emailInput");
    const subscribeBtn = document.getElementById("subscribeBtn");

    subscribeBtn.addEventListener("click", function (e) {
      e.preventDefault(); 
      emailInput.value = ""; 
      emailInput.focus();   
    });
    
  });