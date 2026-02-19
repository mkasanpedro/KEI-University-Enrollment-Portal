import React, { useState } from 'react';
import './App.css';

function App() {
  const [college, setCollege] = useState("");
  const [academicLevel, setAcademicLevel] = useState("Undergraduate");
  
  const [mobile, setMobile] = useState("");
  const [landline, setLandline] = useState("");
  const [year, setYear] = useState("");
  const [gpa, setGpa] = useState("");

  const handleNumericInput = (value, setter) => {
    const cleanValue = value.replace(/[^0-9]/g, "");
    setter(cleanValue);
  };

  const nationalities = [
    "Filipino", "Afghan", "Albanian", "Algerian", "American", "Andorran", "Angolan", "Antiguan", "Argentine", "Armenian",
    "Australian", "Austrian", "Azerbaijani", "Bahamian", "Bahraini", "Bangladeshi", "Barbadian", "Belarusian", "Belgian",
    "Belizean", "Beninese", "Bhutanese", "Bolivian", "Bosnian", "Brazilian", "British", "Bruneian", "Bulgarian", "Burmese",
    "Cambodian", "Canadian", "Chilean", "Chinese", "Colombian", "Costa Rican", "Croatian", "Cuban", "Cypriot", "Czech",
    "Danish", "Dominican", "Dutch", "Ecuadorian", "Egyptian", "Emirati", "Estonian", "Ethiopian", "Finnish", "French",
    "German", "Greek", "Guatemalan", "Haitian", "Honduran", "Hungarian", "Icelandic", "Indian", "Indonesian", "Iranian",
    "Iraqi", "Irish", "Israeli", "Italian", "Japanese", "Jordanian", "Kazakh", "Kenyan", "Korean", "Kuwaiti", "Lao",
    "Latvian", "Lebanese", "Libyan", "Lithuanian", "Luxembourger", "Malaysian", "Maltese", "Mexican", "Moroccan", "Nepalese",
    "New Zealander", "Nicaraguan", "Nigerian", "Norwegian", "Omani", "Pakistani", "Panamanian", "Paraguayan", "Peruvian",
    "Polish", "Portuguese", "Qatari", "Romanian", "Russian", "Saudi", "Singaporean", "Slovak", "Slovenian", "South African",
    "Spanish", "Sri Lankan", "Swedish", "Swiss", "Syrian", "Taiwanese", "Thai", "Turkish", "Ukrainian", "Uruguayan",
    "Uzbek", "Venezuelan", "Vietnamese", "Yemeni", "Zambian", "Zimbabwean", "Other"
  ];

  const undergraduateData = {
    "College of Engineering and Architecture (CEA)": ["BS Architecture", "BS Chemical Engineering", "BS Civil Engineering", "BS Computer Engineering", "BS Electrical Engineering", "BS Electronics Engineering", "BS Industrial Engineering", "BS Mechanical Engineering"],
    "College of Computer Studies (CCS)": ["BS Computer Science", "BS Data Science and Analytics", "BS Entertainment and Multimedia Computing", "BS Information Technology"],
    "College of Business Education (CBE)": ["BS Accountancy", "BS Accounting Information System", "BS Business Administration", "Financial Management", "Human Resource Management", "Logistics and Supply Chain Management", "Marketing Management"],
    "College of Arts (COA)": ["Bachelor of Arts in English Language", "Bachelor of Arts in Political Science"]
  };

  const graduateData = {
    "Doctorate Degrees": ["Doctor in Information Technology", "Doctor of Engineering (CpE)", "PhD in Computer Science"],
    "Master's Degrees": ["Master in Information Systems", "Master in Information Technology", "MS in Computer Science", "M.Eng in Civil Engineering"]
  };

  return (
    <div className="dashboard-wrapper">
      <header>
        <h1>KEI UNIVERSITY</h1>
        <p>Official Student Enrollment Portal</p>
      </header>

      <form onSubmit={(e) => { e.preventDefault(); alert("Form Validated & Submitted Successfully!"); }}>

        {/* 1. Personal Information */}
        <fieldset>
          <legend>1. Personal Information</legend>

          <div className="input-group col-1"><label>First Name</label><input type="text" pattern="[A-Za-z\s]+" required /></div>
          <div className="input-group col-1"><label>Middle Name</label><input type="text" pattern="[A-Za-z\s]+" /></div>
          <div className="input-group col-1"><label>Last Name</label><input type="text" pattern="[A-Za-z\s]+" required /></div>
          <div className="input-group col-1"><label>Suffix</label><input type="text" placeholder="Jr./III" /></div>

          <div className="input-group col-2">
            <label>Date of Birth</label>
            <input type="date" onKeyDown={(e) => e.preventDefault()} required />
          </div>

          <div className="input-group col-1">
            <label>Gender</label>
            <select required>
              <option value="">Select</option>
              <option>Male</option>
              <option>Female</option>
              <option>Non-binary</option>
            </select>
          </div>

          <div className="input-group col-1">
            <label>Nationality</label>
            <select required>
              <option value="">Select</option>
              {nationalities.map((nat) => (
                <option key={nat} value={nat}>{nat}</option>
              ))}
            </select>
          </div>

          <div className="input-group col-4"><label>Religion</label><input type="text" pattern="[A-Za-z\s]+" required /></div>
        </fieldset>

        {/* 2. Contact Details */}
        <fieldset>
          <legend>2. Contact Details</legend>

          <div className="input-group col-2"><label>Email Address</label><input type="email" required /></div>

          <div className="input-group col-1">
            <label>Mobile Number (NUMBERS ONLY)</label>
            <input
              type="text"
              value={mobile}
              onChange={(e) => handleNumericInput(e.target.value, setMobile)}
              placeholder="09123456789"
              maxLength="11"
              required
            />
          </div>

          <div className="input-group col-1">
            <label>Landline (NUMBERS ONLY)</label>
            <input
              type="text"
              value={landline}
              onChange={(e) => handleNumericInput(e.target.value, setLandline)}
            />
          </div>

          <div className="input-group col-2"><label>Street Address</label><input type="text" required /></div>
          <div className="input-group col-2"><label>Barangay</label><input type="text" required /></div>
          <div className="input-group col-2"><label>City</label><input type="text" required /></div>
          <div className="input-group col-2"><label>Province</label><input type="text" required /></div>
        </fieldset>

        {/* 3. Academic History */}
        <fieldset>
          <legend>3. Academic History</legend>

          <div className="input-group col-2"><label>Senior High School Name</label><input type="text" required /></div>

          <div className="input-group col-1">
            <label>Year Graduated</label>
            <input
              type="number"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              min="1900"
              max="2026"
              step="1"
              required
            />
          </div>

          <div className="input-group col-1">
            <label>Grade Average</label>
            <input
              type="number"
              value={gpa}
              onChange={(e) => {
                const val = e.target.value;
                if (/^\d*\.?\d{0,2}$/.test(val)) {
                  setGpa(val);
                }
              }}
              step="0.01"
              min="0"
              max="100"
              required
            />
          </div>
        </fieldset>

        {/* 4. Enrollment Choices */}
        <fieldset>
          <legend>4. Enrollment Choices</legend>

          <div className="input-group col-2">
            <label>Academic Level</label>
            <div className="radio-group">
              <label><input type="radio" name="level" checked={academicLevel === "Undergraduate"} onChange={() => { setAcademicLevel("Undergraduate"); setCollege(""); }} required /> Undergraduate</label>
              <label><input type="radio" name="level" checked={academicLevel === "Graduate"} onChange={() => { setAcademicLevel("Graduate"); setCollege(""); }} /> Graduate</label>
            </div>
          </div>

          <div className="input-group col-2">
            <label>Campus</label>
            <div className="radio-group">
              <label><input type="radio" name="campus" required /> Manila</label>
              <label className="no-wrap-text"><input type="radio" name="campus" /> Quezon City</label>
            </div>
          </div>

          <div className="input-group col-2">
            <label>Department</label>
            <select value={college} onChange={(e) => setCollege(e.target.value)} required>
              <option value="">-- Select --</option>
              {Object.keys(academicLevel === "Undergraduate" ? undergraduateData : graduateData).map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="input-group col-2">
            <label>Degree Program</label>
            <select disabled={!college} required>
              <option value="">{college ? "-- Select Program --" : "Select Department First"}</option>
              {college && (academicLevel === "Undergraduate" ? undergraduateData[college] : graduateData[college]).map(p => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>
        </fieldset>

        <button type="submit" className="submit-btn">SUBMIT REGISTRATION</button>
      </form>
    </div>
  );
}

export default App;
