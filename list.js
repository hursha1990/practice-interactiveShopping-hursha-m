    const input = document.getElementById("item-input");
    const addBtn = document.getElementById("add-btn");
    const list = document.getElementById("shopping-list");

    // Add item
    addBtn.addEventListener("click", () => {
      const itemText = input.value.trim();
      if (itemText === "") return;
 
      const li = document.createElement("li");
      const span = document.createElement("span");
      span.textContent = itemText;

      const editBtn = document.createElement("button");
      editBtn.textContent = "Edit";

      const removeBtn = document.createElement("button");
      removeBtn.textContent = "Remove";

      // Edit item
      editBtn.addEventListener("click", () => {
        if (editBtn.textContent === "Edit") {
         
          const editInput = document.createElement("input");
          editInput.type = "text";
          editInput.value = span.textContent;

          li.insertBefore(editInput, span);
          li.removeChild(span);
          editBtn.textContent = "Save";

        } else {
          const newText = li.querySelector("input").value.trim();
          span.textContent = newText || "";

          li.insertBefore(span, li.querySelector("input"));
          li.removeChild(li.querySelector("input"));
          editBtn.textContent = "Edit";
        }
      });

      // Remove item
      removeBtn.addEventListener("click", () => {
        list.removeChild(li);
      });

      li.appendChild(span);
      li.appendChild(editBtn);
      li.appendChild(removeBtn);
      list.appendChild(li);

    
    });