import React, { useState } from 'react';
import axios from 'axios';
import './EnquiryForm.css';

const EnquiryForm = ({ propertyId, propertyName }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    visitDate: '',
    message: ''
  });
  
  const [status, setStatus] = useState('idle'); // idle, loading, success, error
  const [toastMessage, setToastMessage] = useState('');

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const showToast = (message, type) => {
    setToastMessage(message);
    setStatus(type);
    
    // Hide toast after 5 seconds
    setTimeout(() => {
      setStatus('idle');
      setToastMessage('');
    }, 5000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    
    try {
      await axios.post('http://localhost:5000/api/enquiries', {
        propertyId,
        propertyName,
        ...formData
      });
      
      showToast('✓ Enquiry submitted! We\'ll contact you shortly.', 'success');
      setFormData({ name: '', phone: '', email: '', visitDate: '', message: '' });
    } catch (error) {
      console.error('Error submitting enquiry:', error);
      showToast('Something went wrong. Please try again.', 'error');
    }
  };

  return (
    <div className="enquiry-container">
      
      {/* Toast Notification */}
      {status === 'success' || status === 'error' ? (
        <div className={`toast-notification ${status}`}>
          {toastMessage}
        </div>
      ) : null}

      <div className="enquiry-content">
        
        {/* Left Column: Form */}
        <div className="enquiry-form-wrapper">
          <h2 className="enquiry-heading">Book a Site Visit</h2>
          <p className="enquiry-subtext">Register your interest in <strong>{propertyName}</strong></p>
          
          <form className="enquiry-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full Name *</label>
              <input 
                type="text" 
                id="name" 
                name="name" 
                required 
                value={formData.name} 
                onChange={handleChange} 
                placeholder="John Doe"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="phone">Phone Number *</label>
              <input 
                type="tel" 
                id="phone" 
                name="phone" 
                required 
                value={formData.phone} 
                onChange={handleChange} 
                placeholder="+91 98765 43210"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="email">Email Address *</label>
              <input 
                type="email" 
                id="email" 
                name="email" 
                required 
                value={formData.email} 
                onChange={handleChange} 
                placeholder="johndoe@example.com"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="visitDate">Preferred Visit Date *</label>
              <input 
                type="date" 
                id="visitDate" 
                name="visitDate" 
                required 
                value={formData.visitDate} 
                onChange={handleChange} 
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="message">Message (Optional)</label>
              <textarea 
                id="message" 
                name="message" 
                rows="4" 
                value={formData.message} 
                onChange={handleChange} 
                placeholder="Any specific requirements?"
              ></textarea>
            </div>
            
            <button 
              type="submit" 
              className="submit-btn" 
              disabled={status === 'loading'}
            >
              {status === 'loading' ? 'Submitting...' : 'Submit Enquiry'}
            </button>
          </form>
        </div>
        
        {/* Right Column: Contact Info & Map */}
        <div className="enquiry-info-wrapper">
          <div className="contact-details">
            <h3>Contact Information</h3>
            <p><strong>Phone:</strong> +91 800 555 0199</p>
            <p><strong>Email:</strong> sales@perfectbuildwell.com</p>
            <p><strong>Corporate Office:</strong> 42 Luxury Avenue, Bandra West, Mumbai, MH 400050</p>
          </div>
          
          <div className="map-placeholder">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d120638.06452296726!2d72.77113110940384!3d19.11364501659957!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c9d90e067ba9%3A0x16265e5e40aca410!2sBandra%20West%2C%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Office Location"
            ></iframe>
          </div>
        </div>
        
      </div>
    </div>
  );
};

export default EnquiryForm;
