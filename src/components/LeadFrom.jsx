import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/leadApi";
import {Spin} from "antd"

export default function LeadForm() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
    source: "Website"
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Invalid email format";
    }

    return newErrors;
  };

 const submit = async (e) => {
  e.preventDefault();

  const validationErrors = validate();

  if (Object.keys(validationErrors)?.length > 0) {
    setErrors(validationErrors);
    return;
  }

  try {
    setLoading(true);

    await api.post("/leads", form);

    navigate("/leads");

  } catch (err) {

    if (err.response?.data?.message === "Email already exists") {
      setErrors({ email: "Email already exists" });
    } else {
      alert("Something went wrong");
    }

  } finally {
    setLoading(false);
  }
};


  return (
    <div className="page-center">
      <div className="card form-card">
        <Spin spinning={loading} size="large">
        <h2 className="title">Lead Form</h2>
        <form onSubmit={submit}>
          <div className="field">
            <input
              name="name"
              placeholder="Name *"
              onChange={handleChange}
              className={errors.name ? "input-error" : ""}
            />
            {errors.name && <p className="error">{errors.name}</p>}
          </div>

          <div className="field">
            <input
              name="email"
              placeholder="Email *"
              onChange={handleChange}
              className={errors.email ? "input-error" : ""}
            />
            {errors.email && <p className="error">{errors.email}</p>}
          </div>

          <input name="phone" placeholder="Phone" onChange={handleChange}/>
          <input name="company" placeholder="Company" onChange={handleChange}/>
          <textarea name="message" placeholder="Message" onChange={handleChange}/>

          <select name="source" onChange={handleChange}>
            <option>Website</option>
            <option>Instagram</option>
            <option>Referral</option>
            <option>Other</option>
          </select>

          <div className="btn-row">
            <button disabled={loading} className="primary-btn">
              {loading ? "Submitting..." : "Submit"}
            </button>

            <button
              type="button"
              className="secondary-btn"
              onClick={() => navigate("/leads")}
            >
              View Leads
            </button>
          </div>
        </form>
        </Spin>
      </div>
    </div>
  );
}
