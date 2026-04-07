import { useFormik } from "formik";

// import formik hook

//“Formik is a library used to handle forms in React”
// To avoid the use of state and onChange handlers for each input, Formik provides a hook called useFormik that simplifies form management.

const FormikExample = () => {
  // Step 1: Initialize Formik
  const formik = useFormik({
    // Step 2: Initial values (starting state of form)
    initialValues: {
      name: "", // name field starts empty
      email: "", // email field starts empty
      password: "", // password field starts empty
    },

    // Step 3: What happens on form submit
    onSubmit: (values) => {
      console.log(values); // print all form data in console
      alert("Form Submitted"); // show alert (for demo)
    },
  });

  return (
    <div style={{ padding: "20px" }}>
      <h2>Formik Form Example</h2>

      {/* Step 4: Connect form with Formik */}
      <form onSubmit={formik.handleSubmit}>
        {/* ---------------- NAME FIELD ---------------- */}
        <input
          type="text"
          name="name" // must match initialValues key
          placeholder="Enter name"
          value={formik.values.name}
          // current value of input (controlled component)

          onChange={formik.handleChange}
          // automatically updates formik.values.name
        />

        <br />
        <br />

        {/* ---------------- EMAIL FIELD ---------------- */}
        <input
          type="email"
          name="email"
          placeholder="Enter email"
          value={formik.values.email}
          // gets current email value

          onChange={formik.handleChange}
          // updates email value
        />

        <br />
        <br />

        {/* ---------------- PASSWORD FIELD ---------------- */}
        <input
          type="password"
          name="password"
          placeholder="Enter password"
          value={formik.values.password}
          // current password value

          onChange={formik.handleChange}
          // updates password value
        />

        <br />
        <br />

        {/* ---------------- SUBMIT BUTTON ---------------- */}
        <button type="submit">Submit</button>
        {/* clicking this triggers handleSubmit → onSubmit */}
      </form>

      <hr />

      {/* Step 5: Show live data  */}
      <h3>Live Form Data:</h3>
      <p>Name: {formik.values.name}</p>
      <p>Email: {formik.values.email}</p>
      <p>Password: {formik.values.password}</p>
    </div>
  );
};

export default FormikExample;
