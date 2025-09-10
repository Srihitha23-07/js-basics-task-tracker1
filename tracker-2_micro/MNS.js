// References
const noteInput = document.getElementById("noteInput");
const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");
const notesContainer = document.getElementById("notesContainer");

// Add note
addBtn.addEventListener("click", function() {
    const noteText = noteInput.value.trim();

    if(noteText === "") {
        alert("Please enter a note!");
        return;
    }

    // Remove "No notes yet." if it's the first note
    if(notesContainer.innerHTML === "No notes yet.") {
        notesContainer.innerHTML = "";
    }

    // Append new note
    const noteDiv = document.createElement("div");
    noteDiv.className = "note";
    noteDiv.innerHTML = noteText;
    notesContainer.appendChild(noteDiv);

    // Clear input and focus
    noteInput.value = "";
    noteInput.focus();
});

// Clear all notes
clearBtn.addEventListener("click", function() {
    notesContainer.innerHTML = "No notes yet.";
});

// Optional: auto-disable Add Note button when input is empty
noteInput.addEventListener("input", function() {
    addBtn.disabled = noteInput.value.trim() === "";
});

// Initialize button state
addBtn.disabled = true;
