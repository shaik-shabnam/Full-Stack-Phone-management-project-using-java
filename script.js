const url="http://localhost:8070/api/mobiles";
// Function to handle form submission (Add Mobile)
document.getElementById("mobile-form").addEventListener("submit", function (e) {
    e.preventDefault(); // Prevent form submission
    
    const name = document.getElementById("mobile-name").value;
    const id = document.getElementById("mobile-id").value;
    const color = document.getElementById("mobile-color").value;
    const storage = document.getElementById("mobile-storage").value;
  
    if (name && id && color && storage) {
      const mobileItem = {
        name: name,
        id: id,
        color: color,
        storage: storage,
      };
  
      addMobileToList(mobileItem);
      clearForm();
    }
  });
  
  // Add mobile to the list
  function addMobileToList(mobileItem) {
    const mobileList = document.getElementById("mobile-list");
  
    const mobileElement = document.createElement("div");
    mobileElement.classList.add("mobile-item");
    mobileElement.innerHTML = `
      <span>${mobileItem.name}</span> (ID: ${mobileItem.id}) - ${mobileItem.color}, ${mobileItem.storage}GB
      <button class="edit-btn" onclick="editMobile('${mobileItem.id}')">Edit</button>
      <button onclick="deleteMobile(this)">Delete</button>
    `;
    
    mobileList.appendChild(mobileElement);
  }
  
  // Delete a mobile item
  function deleteMobile(button) {
    const mobileItem = button.parentElement;
    mobileItem.remove();
  }
  
  // Edit mobile details
  function editMobile(mobileId) {
    const mobileItems = document.querySelectorAll('.mobile-item');
    for (let item of mobileItems) {
      if (item.innerHTML.includes(mobileId)) {
        const name = item.querySelector('span').innerText;
        const color = item.querySelector('span').nextSibling.nodeValue.split(',')[1].trim();
  
        document.getElementById('mobile-name').value = name;
        document.getElementById('mobile-id').value = mobileId;
        document.getElementById('mobile-color').value = color;
      }
    }
  }
  
  // Clear the form fields after submission
  function clearForm() {
    document.getElementById("mobile-name").value = "";
    document.getElementById("mobile-id").value = "";
    document.getElementById("mobile-color").value = "";
    document.getElementById("mobile-storage").value = "";
  }
  