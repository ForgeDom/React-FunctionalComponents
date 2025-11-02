import React, { useState } from "react";
// import { Component } from "react";

export default function UserForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};

    if (!name.trim()) {
      errs.name = "Ім'я обов'язкове";
    } else if (name.length < 2) {
      errs.name = "Ім'я має бути не менше 2 символів";
    } else if (name.length > 20) {
      errs.name = "Ім'я має бути не більше 20 символів";
    }

    if (!phone.trim()) {
      errs.phone = "Телефон обов'язковий";
    } else if (!/^[0-9]+$/.test(phone)) {
      errs.phone = "Тільки цифри";
    } else if (phone.length < 10) {
      errs.phone = "Мінімальна довжина телефону — 10 цифр";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    console.log("FORM OK", { name, phone });
    handleReset();
  };

  const handleReset = () => {
    setName("");
    setPhone("");
    setErrors({});
  };

  const inputStyle = (field) => ({
    border: errors[field] ? "1px solid red" : "1px solid #ccc",
    padding: "6px 8px",
    borderRadius: "4px",
    width: "100%",
  });

  return (
    <form
      onSubmit={handleSubmit}
      style={{ maxWidth: "400px", display: "flex", flexDirection: "column", gap: "10px" }}
    >
      <div>
        <label>Ім'я:</label>
        <input
          name="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={inputStyle("name")}
          placeholder="Введіть ім'я"
        />
        {errors.name && (
          <div style={{ color: "red", fontSize: "12px" }}>{errors.name}</div>
        )}
      </div>

      <div>
        <label>Телефон:</label>
        <input
          name="phone"
          value={phone}
          onChange={(e) => {
            const numeric = e.target.value.replace(/\D/g, "");
            setPhone(numeric);
          }}
          style={inputStyle("phone")}
          placeholder="Напр. 0971234567"
        />
        {errors.phone && (
          <div style={{ color: "red", fontSize: "12px" }}>{errors.phone}</div>
        )}
      </div>

      <div style={{ display: "flex", gap: "8px" }}>
        <button type="submit">Відправити</button>
        <button type="button" onClick={handleReset}>
          Скинути
        </button>
      </div>
    </form>
  );
}



// class UserForm extends Component {
//   state = {
//     name: "",
//     phone: "",
//     errors: {},
//   };

//   validate = () => {
//     const errors = {};
//     const { name, phone } = this.state;

//     if (!name.trim()) {
//       errors.name = "Ім'я обов'язкове";
//     } else if (name.length < 2) {
//       errors.name = "Ім'я має бути не менше 2 символів";
//     } else if (name.length > 20) {
//       errors.name = "Ім'я має бути не більше 20 символів";
//     }

//     // телефон
//     if (!phone.trim()) {
//       errors.phone = "Телефон обов'язковий";
//     } else if (!/^[0-9]+$/.test(phone)) {
//       errors.phone = "Тільки цифри";
//     } else if (phone.length < 10) {
//       errors.phone = "Мінімальна довжина телефону — 10 цифр";
//     }

//     this.setState({ errors });
//     return Object.keys(errors).length === 0;
//   };

//   handleChange = (e) => {
//     const { name, value } = e.target;

//     if (name === "phone") {
//       const numeric = value.replace(/\D/g, "");
//       this.setState({ [name]: numeric });
//     } else {
//       this.setState({ [name]: value });
//     }
//   };

//   handleSubmit = (e) => {
//     e.preventDefault();
//     if (!this.validate()) return;

//     console.log("FORM OK", this.state);

//     // this.setState({ name: "", phone: "", errors: {} });
//   };

//   handleReset = () => {
//     this.setState({
//       name: "",
//       phone: "",
//       errors: {},
//     });
//   };

//   render() {
//     const { name, phone, errors } = this.state;

//     const inputStyle = (field) => ({
//       border: errors[field] ? "1px solid red" : "1px solid #ccc",
//       padding: "6px 8px",
//       borderRadius: "4px",
//       width: "100%",
//     });

//     return (
//       <form
//         onSubmit={this.handleSubmit}
//         style={{ maxWidth: "400px", display: "flex", flexDirection: "column", gap: "10px" }}
//       >
//         <div>
//           <label>Ім'я:</label>
//           <input
//             name="name"
//             value={name}
//             onChange={this.handleChange}
//             style={inputStyle("name")}
//             placeholder="Введіть ім'я"
//           />
//           {errors.name && (
//             <div style={{ color: "red", fontSize: "12px" }}>{errors.name}</div>
//           )}
//         </div>

//         <div>
//           <label>Телефон:</label>
//           <input
//             name="phone"
//             value={phone}
//             onChange={this.handleChange}
//             style={inputStyle("phone")}
//             placeholder="Напр. 0971234567"
//           />
//           {errors.phone && (
//             <div style={{ color: "red", fontSize: "12px" }}>{errors.phone}</div>
//           )}
//         </div>

//         <div style={{ display: "flex", gap: "8px" }}>
//           <button type="submit">Відправити</button>
//           <button type="button" onClick={this.handleReset}>
//             Скинути
//           </button>
//         </div>
//       </form>
//     );
//   }
// }