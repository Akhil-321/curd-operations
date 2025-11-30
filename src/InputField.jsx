// import React, { useState } from "react";

// function PhoneNumberInput() {
//   const [value, setValue] = useState("");

//   const handleKeyDown = (e) => {
//     const controlKeys = [
//       "Backspace",
//       "Delete",
//       "Tab",
//       "ArrowLeft",
//       "ArrowRight",
//     ];
//     if (
//       !/[0-9]/.test(e.key) && // block non-digit keys
//       !controlKeys.includes(e.key)
//     ) {
//       e.preventDefault();
//     }

//     // Prevent typing more than 10 digits
//     if (/[0-9]/.test(e.key) && value.length >= 10) {
//       e.preventDefault();
//     }
//   };

//   const handleKeyUp = (e) => {
//     // You can perform additional actions here if needed
//     console.log("Key released:", e.key);
//   };

//   const handleChange = (e) => {
//     setValue(e.target.value);
//   };

//   return (
//     <div style={{ margin: "20px" }}>
//       <label htmlFor="phone">Phone Number (10 digits only): </label>
//       <input
//         id="phone"
//         type="text"
//         value={value}
//         onChange={handleChange}
//         onKeyDown={handleKeyDown}
//         // onKeyUp={handleKeyUp}
//         // maxLength={20} // additional safety
//         placeholder="Enter phone number"
//         style={{
//           padding: "8px",
//           width: "200px",
//           fontSize: "16px",
//         }}
//       />
//     </div>
//   );
// }

// export default PhoneNumberInput;

// import React, { useState } from "react";
// import PhoneInput from "react-phone-number-input";
// import "react-phone-number-input/style.css";

// function App() {
//   const [value, setValue] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     alert(`Phone Number: ${value}`);
//   };

//   return (
//     <div
//       style={{ maxWidth: "400px", margin: "50px auto", textAlign: "center" }}
//     >
//       <h2>📱 React Phone Number Input</h2>
//       <form onSubmit={handleSubmit}>
//         <PhoneInput
//           placeholder="Enter phone number"
//           // maxLength={10}
//           value={value}
//           onChange={setValue}
//           defaultCountry="US" // set default country (e.g., 'US', 'IN', 'GB')
//           international
//         />
//         <br />
//         <button
//           type="submit"
//           style={{
//             backgroundColor: "#007bff",
//             color: "white",
//             border: "none",
//             padding: "10px 20px",
//             borderRadius: "5px",
//             cursor: "pointer",
//           }}
//         >
//           Submit
//         </button>
//       </form>

//       <input
//   type="tel"
//   id="phoneNumber"
//   name="phoneNumber"
//   placeholder="1 (XXX) XXX-XXXX"
//   value={formValues.phoneNumber}
//   maxLength={17}
//   onChange={(e) => {
//     if (!e || !e.target) return;

//     let input = e.target.value.replace(/\D/g, ""); // remove all non-digits

//     // Limit to 11 digits (1 + 10 numbers)
//     if (input.length > 11) input = input.slice(0, 11);

//     // Format using regex groups
//     let formatted = input
//       .replace(/^(\d{1})(\d{0,3})(\d{0,3})(\d{0,4}).*/, (match, g1, g2, g3, g4) => {
//         let result = g1 ? `${g1}` : "";
//         if (g2) result += ` (${g2}`;
//         if (g3) result += `) ${g3}`;
//         if (g4) result += `-${g4}`;
//         return result;
//       });

//     changeHandler("phoneNumber", formatted);
//   }}
//   onKeyDown={(e) => {
//     // Allow only numbers, backspace, delete, arrows, tab
//     if (
//       !/[0-9]/.test(e.key) &&
//       !["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab"].includes(e.key)
//     ) {
//       e.preventDefault();
//     }
//   }}
//   style={{ width: "160px" }}
//   required
// />

//     </div>
//   );
// }

// export default App;

import React, { useState } from "react";
import { Grid } from "@mui/material"; // optional — remove if not using MUI

const PhoneInputExample = () => {
  // 🔹 Step 1: State to store form values
  const [formValues, setFormValues] = useState({
    phoneNumber: "",
  });

  const [errorState, setErrorState] = useState({
    phoneNumber: "1 ",
  });

  // 🔹 Step 2: Generic changeHandler
  const changeHandler = (field, value) => {
    setFormValues((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <Grid item md={9} xs={12} style={{ marginTop: "20px" }}>
      <label
        htmlFor="phoneNumber"
        style={{ display: "block", marginBottom: "6px" }}
      >
        Phone Number
      </label>

      <input
        type="tel"
        // defaultCounty={"US"}
        id="phoneNumber"
        name="phoneNumber"
        placeholder="1 (XXX) XXX-XXXX"
        value={formValues.phoneNumber}
        maxLength={17}
        onChange={(e) => {
          if (!e || !e.target) return;

          let input = e.target.value.replace(/\D/g, ""); // remove non-digits
          if (input.length > 11) input = input.slice(0, 11); // limit to 11 digits

          // 🔹 Format number using regex (no substring)
          let formatted = input.replace(
            /^(\d{1})(\d{0,3})(\d{0,3})(\d{0,4}).*/,
            (match, g1, g2, g3, g4) => {
              let result = g1 ? `${g1}` : "";
              if (g2) result += ` (${g2}`;
              if (g3) result += `) ${g3}`;
              if (g4) result += `-${g4}`;
              return result;
            }
          );

          changeHandler("phoneNumber", formatted);
        }}
        onKeyDown={(e) => {
          // Allow only digits, Backspace, Delete, Arrows, Tab
          if (
            !/[0-9]/.test(e.key) &&
            !["Backspace", "Delete", "ArrowLeft", "ArrowRight", "Tab"].includes(
              e.key
            )
          ) {
            e.preventDefault();
          }
        }}
        onBlur={() =>
          setErrorState((prev) => ({
            ...prev,
            phoneNumber: { ...prev.phoneNumber, warning: false },
          }))
        }
        style={{
          width: "180px",
          padding: "8px",
          borderRadius: "6px",
          border: "1px solid #ccc",
        }}
        required
      />

      {/* Example: show formatted value */}
      <p style={{ marginTop: "10px", fontSize: "14px" }}>
        Value: <strong>{formValues.phoneNumber}</strong>
      </p>
    </Grid>
  );
};

export default PhoneInputExample;
