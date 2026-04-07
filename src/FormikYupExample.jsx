// Import Yup for validation
// Yup is used to define rules for form fields (like required, email format, etc.)
import * as Yup from "yup";

// Import useFormik hook from Formik
// This hook helps us manage the entire form (values, changes, submit, etc.)
import { useFormik } from "formik";

const FormikYupExample = () => {
  // ---------------- STEP 1: DEFINE VALIDATION RULES ----------------
  // This schema defines what is valid and what is invalid input
  // Think of this as "rules for the form"
  const validationSchema = Yup.object({
    // NAME FIELD VALIDATION
    name: Yup.string() // must be a string
      .required("Name is required"), // cannot be empty

    // EMAIL FIELD VALIDATION
    email: Yup.string()
      .email("Invalid email format") // must follow email pattern
      .required("Email is required"), // cannot be empty

    // PASSWORD FIELD VALIDATION
    password: Yup.string()
      .min(6, "Password must be at least 6 characters") // minimum length
      .required("Password is required"), // cannot be empty
  });

  // ---------------- STEP 2: INITIALIZE FORMIK ----------------
  // useFormik returns an object that controls the entire form
  const formik = useFormik({
    // initialValues = starting state of the form
    // This is similar to useState but for the entire form
    initialValues: {
      name: "", // initial value of name input
      email: "", // initial value of email input
      password: "", // initial value of password input
    },

    // connect Yup validation schema with Formik
    // Formik will automatically validate using these rules
    validationSchema: validationSchema,

    // onSubmit runs when user submits the form
    onSubmit: (values) => {
      // values = all form data entered by user
      console.log(values); // print values in console

      // just for demo
      alert("Form Submitted Successfully");
    },
  });

  // ---------------- STEP 3: UI (FORM DESIGN) ----------------
  return (
    <div style={{ padding: "20px" }}>
      <h2>Formik + Yup Validation Example</h2>

      {/* connect HTML form with Formik */}
      {/* handleSubmit ensures validation runs before submission */}
      <form onSubmit={formik.handleSubmit}>
        {/* ================= NAME FIELD ================= */}
        <input
          type="text"
          name="name"
          // IMPORTANT: name must match initialValues key
          // this is how Formik knows which field to update

          placeholder="Enter name"
          value={formik.values.name}
          // current value of the input
          // makes this a "controlled component"

          onChange={formik.handleChange}
          // automatically updates formik.values.name when user types

          onBlur={formik.handleBlur}
          // marks field as "touched" when user leaves the input
          // used to control when errors should appear
        />

        {/* show error only when:
            1. user has interacted with field (touched)
            2. there is a validation error
        */}
        {formik.touched.name && formik.errors.name && (
          <p style={{ color: "red" }}>{formik.errors.name}</p>
        )}

        <br />
        <br />

        {/* ================= EMAIL FIELD ================= */}
        <input
          type="email"
          name="email"
          placeholder="Enter email"
          value={formik.values.email}
          // current email value

          onChange={formik.handleChange}
          // update email automatically

          onBlur={formik.handleBlur}
          // mark as touched
        />

        {formik.touched.email && formik.errors.email && (
          <p style={{ color: "red" }}>{formik.errors.email}</p>
        )}

        <br />
        <br />

        {/* ================= PASSWORD FIELD ================= */}
        <input
          type="password"
          name="password"
          placeholder="Enter password"
          value={formik.values.password}
          // current password value

          onChange={formik.handleChange}
          // update password

          onBlur={formik.handleBlur}
          // mark as touched
        />

        {formik.touched.password && formik.errors.password && (
          <p style={{ color: "red" }}>{formik.errors.password}</p>
        )}

        <br />
        <br />

        {/* ================= SUBMIT BUTTON ================= */}
        <button type="submit">Submit</button>
      </form>

      <hr />

      {/* ---------------- STEP 4: LIVE DATA DISPLAY ---------------- */}
      <h3>Live Form Data:</h3>

      <p>Name: {formik.values.name}</p>
      <p>Email: {formik.values.email}</p>
      <p>Password: {formik.values.password}</p>
    </div>
  );
};

export default FormikYupExample;
