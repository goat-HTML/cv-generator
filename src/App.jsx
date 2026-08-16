import { useState } from "react";

function App() {
  // ----------------------------------------------------
  // 1. STATE (Where our data lives)
  // ----------------------------------------------------

  // Holds the user's personal details
  const [personalInfo, setPersonalInfo] = useState({
    name: "",
    email: "",
    phone: "",
    cityOfBirth: ""
  });

  // Holds the list of schools (starts with 1 empty school)
  const [educationList, setEducationList] = useState([
    { id: 1, school: "", degree: "", dates: "" }
  ]);

  // ----------------------------------------------------
  // 2. FUNCTIONS (How we change our data)
  // ----------------------------------------------------

  // Step 1: Update Personal Info when typing
  const handlePersonalChange = (e) => {
    const inputName = e.target.name;   // Which box is being typed in? (e.g. "name", "email")
    const inputValue = e.target.value; // What did the user type?

    // Make a copy of the old personalInfo object
    const updatedPersonal = { ...personalInfo };

    // Update the specific field with the new text
    updatedPersonal[inputName] = inputValue;

    // Save the new object into state
    setPersonalInfo(updatedPersonal);
  };

  // Step 2: Update an Education item when typing
  const handleEducationChange = (index, e) => {
    const inputName = e.target.name;   // e.g. "school" or "degree"
    const inputValue = e.target.value; // what the user typed

    // 1. Make a copy of the whole list
    const updatedList = [...educationList];

    // 2. Update the field on that specific school
    updatedList[index][inputName] = inputValue;

    // 3. Save the new list into state
    setEducationList(updatedList);
  };

  // Step 3: Add a new blank school card
  const handleAddEducation = () => {
    // 1. Create a new empty school object
    const newSchool = {
      id: educationList.length + 1,
      school: "",
      degree: "",
      dates: ""
    };

    // 2. Add it to the end of the existing list
    const updatedList = [...educationList, newSchool];

    // 3. Save the new list into state
    setEducationList(updatedList);
  };

  // Step 4: Delete a school card
  const handleDeleteEducation = (indexToDelete) => {
    // 1. Make a copy of the list
    const updatedList = [...educationList];

    // 2. Remove 1 item at that index position
    updatedList.splice(indexToDelete, 1);

    // 3. Save the updated list into state
    setEducationList(updatedList);
  };

  // Step 5: Save button action
  const handleSubmit = (e) => {
    e.preventDefault(); // Stops the browser from reloading the page
    console.log("Personal Details:", personalInfo);
    console.log("Education Details:", educationList);
    alert("CV Data Saved! Check the browser console.");
  };

  // ----------------------------------------------------
  // 3. USER INTERFACE (HTML / JSX)
  // ----------------------------------------------------
  return (
    <div className="app-container">
      <header className="header">
        <h1>CV Builder</h1>
        <p>Create your CV in real time</p>
      </header>

      <div className="cv-builder">
        
        {/* ================= LEFT SIDE: FORM ================= */}
        <form className="form-column" onSubmit={handleSubmit}>
          
          {/* Section 1: Personal Details */}
          <div className="form-card">
            <h2>Personal Information</h2>

            <div className="input-group">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                value={personalInfo.name}
                onChange={handlePersonalChange}
              />
            </div>

            <div className="input-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={personalInfo.email}
                onChange={handlePersonalChange}
              />
            </div>

            <div className="input-group">
              <label>Phone</label>
              <input
                type="tel"
                name="phone"
                value={personalInfo.phone}
                onChange={handlePersonalChange}
              />
            </div>

            <div className="input-group">
              <label>City of Birth</label>
              <textarea
                name="cityOfBirth"
                value={personalInfo.cityOfBirth}
                onChange={handlePersonalChange}
              />
            </div>
          </div>

          {/* Section 2: Education List */}
          <div className="form-card">
            <h2>Education</h2>

            {/* Loop over every education item in the list */}
            {educationList.map((edu, index) => (
              <div key={edu.id} className="education-item">
                
                <div className="education-item-header">
                  <h4>School #{index + 1}</h4>
                  
                  {/* Only show Delete button if there is more than 1 item */}
                  {educationList.length > 1 && (
                    <button
                      type="button"
                      className="delete-btn"
                      onClick={() => handleDeleteEducation(index)}
                    >
                      Delete
                    </button>
                  )}
                </div>

                <div className="input-group">
                  <label>School Name</label>
                  <input
                    type="text"
                    name="school"
                    value={edu.school}
                    onChange={(e) => handleEducationChange(index, e)}
                  />
                </div>

                <div className="input-group">
                  <label>Degree</label>
                  <input
                    type="text"
                    name="degree"
                    value={edu.degree}
                    onChange={(e) => handleEducationChange(index, e)}
                  />
                </div>

                <div className="input-group">
                  <label>Dates</label>
                  <input
                    type="text"
                    name="dates"
                    placeholder="e.g. 2020 - 2024"
                    value={edu.dates}
                    onChange={(e) => handleEducationChange(index, e)}
                  />
                </div>
              </div>
            ))}

            {/* Button to add a new card */}
            <button
              type="button"
              className="btn-add"
              onClick={handleAddEducation}
            >
              + Add Another School
            </button>

            {/* Submit button */}
            <button type="submit" className="btn-submit">
              Save CV
            </button>
            
          </div>
        </form>

        {/* ================= RIGHT SIDE: PREVIEW ================= */}
        <aside className="preview">
          <h2>CV Preview</h2>

          <div className="preview-section">
            <h3>Personal Details</h3>
            <p><strong>Name:</strong> {personalInfo.name || "—"}</p>
            <p><strong>Email:</strong> {personalInfo.email || "—"}</p>
            <p><strong>Phone:</strong> {personalInfo.phone || "—"}</p>
            <p><strong>City of Birth:</strong> {personalInfo.cityOfBirth || "—"}</p>
          </div>

          <div className="preview-section">
            <h3>Education</h3>
            {educationList.map((edu, index) => (
              <div key={edu.id}>
                <p><strong>School:</strong> {edu.school || "—"}</p>
                <p><strong>Degree:</strong> {edu.degree || "—"}</p>
                <p><strong>Dates:</strong> {edu.dates || "—"}</p>
                
                {/* Draw a line between items, but not after the last item */}
                {index < educationList.length - 1 && (
                  <hr className="preview-divider" />
                )}
              </div>
            ))}
          </div>
          {/* PDF Download Button */}
          <button type="button" className="btn-print" onClick={() => window.print()}>
    Download CV as PDF
  </button>
        </aside>

      </div>
    </div>
  );
}

export default App;