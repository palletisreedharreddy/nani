import React, { useState } from 'react';

const NewContactForm = () => {
  const [formData, setFormData] = useState({
    Name: '',
    Organisation: '',
    Email: '',
    'Phone Number': '',
    'Query Subject': '',
    Message: ''
  });
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const web3FormData = new FormData();
    // Preserve the access key from the original files
    web3FormData.append('access_key', '11f4d967-9885-4454-a515-f3246e07e641'); 
    
    Object.entries(formData).forEach(([key, value]) => {
      web3FormData.append(key, value);
    });

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: web3FormData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        // Clear form fields after successful submission
        setFormData({
          Name: '',
          Organisation: '',
          Email: '',
          'Phone Number': '',
          'Query Subject': '',
          Message: ''
        });
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
      } else {
        console.error('Web3Forms submission failed for complex form');
      }
    } catch (error) {
      console.error('Error submitting the complex form:', error);
    }
  };

  return (
    <div className="contact-form-container">
      <form className="web3form-submit-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <div className="form-control">
            <label htmlFor="name">Name *</label>
            <input type="text" id="name" name="Name" placeholder="Name" value={formData.Name} onChange={handleChange} required />
          </div>
          <div className="form-control">
            <label htmlFor="organisation">Organisation *</label>
            <input type="text" id="organisation" name="Organisation" placeholder="Organisation" value={formData.Organisation} onChange={handleChange} required />
          </div>
        </div>
        <div className="form-group">
          <div className="form-control">
            <label htmlFor="emailId">Email Id *</label>
            <input type="email" id="emailId" name="Email" placeholder="Email Id" value={formData.Email} onChange={handleChange} required />
          </div>
          <div className="form-control">
            <label htmlFor="phone">Phone Number *</label>
            <input type="tel" id="phone" name="Phone Number" placeholder="Phone Number" value={formData['Phone Number']} onChange={handleChange} required />
          </div>
        </div>
        <div className="form-control full-width" style={{ marginBottom: '20px' }}>
          <label htmlFor="query">What is my query about? *</label>
          <select id="query" name="Query Subject" value={formData['Query Subject']} onChange={handleChange} required>
            <option value="" disabled>Select Query</option>
            <option value="General Inquiry">General Inquiry</option>
            <option value="Project Proposal">Project Proposal</option>
            <option value="Careers">Careers</option>
            <option value="Maintenance">Maintenance</option>
          </select>
        </div>
        <div className="form-control full-width">
          <label htmlFor="message">Start typing here... *</label>
          <textarea id="message" name="Message" placeholder="Start typing here..." rows="5" value={formData.Message} onChange={handleChange} required></textarea>
        </div>
        <button type="submit" className="submit-btn">Submit</button>
      </form>
      {success && (
        <div className="success-message-full" style={{ display: 'block' }}>
          Form submitted successfully! We will contact you shortly.
        </div>
      )}
    </div>
  );
};

export default NewContactForm;