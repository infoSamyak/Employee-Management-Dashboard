import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createEmployee } from '../features/employees/employeeThunks';
import { resetAddStatus } from '../features/employees/employeeSlice';
import { Link } from 'react-router-dom';

const DEPARTMENTS = ['Engineering', 'Marketing', 'HR', 'Finance', 'Sales', 'Operations', 'Design'];

const initialForm = {
  firstName: '',
  lastName: '',
  email: '',
  age: '',
  gender: '',
  phone: '',
  department: '',
};

function AddEmployee() {
  const dispatch = useDispatch();
  const { addLoading, addError, addSuccess } = useSelector((state) => state.employees);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    return () => {
      dispatch(resetAddStatus());
    };
  }, [dispatch]);

  useEffect(() => {
    if (addSuccess) {
      setForm(initialForm);
      setErrors({});
    }
  }, [addSuccess]);

  const validate = () => {
    const newErrors = {};
    if (!form.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!form.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!form.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = 'Enter a valid email';
    }
    if (!form.age) {
      newErrors.age = 'Age is required';
    } else if (isNaN(form.age) || Number(form.age) <= 0) {
      newErrors.age = 'Enter a valid age';
    }
    if (!form.gender) newErrors.gender = 'Gender is required';
    if (!form.phone.trim()) newErrors.phone = 'Phone is required';
    if (!form.department) newErrors.department = 'Department is required';
    return newErrors;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    dispatch(
      createEmployee({
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        age: Number(form.age),
        gender: form.gender,
        phone: form.phone,
        company: { department: form.department },
      })
    );
  };

  const inputStyle = { padding: '8px', width: '100%', boxSizing: 'border-box', border: '1px solid #ccc', borderRadius: '4px' };
  const labelStyle = { display: 'block', marginBottom: '4px', fontWeight: '500' };
  const fieldStyle = { marginBottom: '16px' };
  const errorStyle = { color: 'red', fontSize: '12px', marginTop: '4px' };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
        <Link to="/employees">← Back</Link>
        <h2 style={{ margin: 0 }}>Add Employee</h2>
      </div>

      {addSuccess && (
        <div style={{ background: '#e6ffe6', border: '1px solid green', padding: '12px', borderRadius: '4px', marginBottom: '16px' }}>
          Employee added successfully!
        </div>
      )}

      {addError && (
        <div style={{ background: '#fff0f0', border: '1px solid red', padding: '12px', borderRadius: '4px', marginBottom: '16px' }}>
          Error: {addError}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div style={fieldStyle}>
          <label style={labelStyle}>First Name *</label>
          <input name="firstName" value={form.firstName} onChange={handleChange} style={inputStyle} />
          {errors.firstName && <p style={errorStyle}>{errors.firstName}</p>}
        </div>

        <div style={fieldStyle}>
          <label style={labelStyle}>Last Name *</label>
          <input name="lastName" value={form.lastName} onChange={handleChange} style={inputStyle} />
          {errors.lastName && <p style={errorStyle}>{errors.lastName}</p>}
        </div>

        <div style={fieldStyle}>
          <label style={labelStyle}>Email *</label>
          <input name="email" type="email" value={form.email} onChange={handleChange} style={inputStyle} />
          {errors.email && <p style={errorStyle}>{errors.email}</p>}
        </div>

        <div style={fieldStyle}>
          <label style={labelStyle}>Age *</label>
          <input name="age" type="number" value={form.age} onChange={handleChange} style={inputStyle} />
          {errors.age && <p style={errorStyle}>{errors.age}</p>}
        </div>

        <div style={fieldStyle}>
          <label style={labelStyle}>Gender *</label>
          <select name="gender" value={form.gender} onChange={handleChange} style={inputStyle}>
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
          {errors.gender && <p style={errorStyle}>{errors.gender}</p>}
        </div>

        <div style={fieldStyle}>
          <label style={labelStyle}>Phone *</label>
          <input name="phone" value={form.phone} onChange={handleChange} style={inputStyle} />
          {errors.phone && <p style={errorStyle}>{errors.phone}</p>}
        </div>

        <div style={fieldStyle}>
          <label style={labelStyle}>Department *</label>
          <select name="department" value={form.department} onChange={handleChange} style={inputStyle}>
            <option value="">Select Department</option>
            {DEPARTMENTS.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
          {errors.department && <p style={errorStyle}>{errors.department}</p>}
        </div>

        <button
          type="submit"
          disabled={addLoading}
          style={{ padding: '10px 24px', background: '#007bff', color: '#fff', border: 'none', borderRadius: '4px', cursor: addLoading ? 'not-allowed' : 'pointer' }}
        >
          {addLoading ? 'Submitting...' : 'Submit'}
        </button>
      </form>
    </div>
  );
}

export default AddEmployee;
