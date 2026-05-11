import React, { useState } from 'react'
import axios from 'axios'

const ContactPage = () => {
  const [formData, setFormData] = useState({
    cusname: '',
    cusemail: '',
    cusphone: '',
    cusmessage: '',
    cusaddress: '',
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const res = await axios.post(
        'http://localhost:2600/api/contact',
        formData,
      )

      if (res.data.success) {
        alert('Message Sent Successfully')

        setFormData({
          cusname: '',
          cusemail: '',
          cusphone: '',
          cusmessage: '',
          cusaddress: '',
        })
      }
    } catch (error) {
      console.error(error)
      alert('Something went wrong')
    }
  }
  return (
    <>
      <section className="contact-page section-big-py-space b-g-light">
        <div className="custom-container">
          <div className="row section-big-pb-space">
            <div className="col-xl-6 offset-xl-3">
              <h3 className="text-center mb-3">Get in touch</h3>

              <form className="theme-form" onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-md-6">
                    <div className="form-group">
                      <label>Full Name</label>

                      <input
                        type="text"
                        className="form-control"
                        name="cusname"
                        value={formData.cusname}
                        onChange={handleChange}
                        placeholder="Enter Your Name"
                        required
                      />
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="form-group">
                      <label>Email</label>

                      <input
                        type="email"
                        className="form-control"
                        name="cusemail"
                        value={formData.cusemail}
                        onChange={handleChange}
                        placeholder="Enter Email"
                        required
                      />
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="form-group">
                      <label>Phone Number</label>

                      <input
                        type="text"
                        className="form-control"
                        name="cusphone"
                        value={formData.cusphone}
                        onChange={handleChange}
                        placeholder="Enter Phone Number"
                        required
                      />
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="form-group">
                      <label>Address</label>

                      <input
                        type="text"
                        className="form-control"
                        name="cusaddress"
                        value={formData.cusaddress}
                        onChange={handleChange}
                        placeholder="Enter Address"
                      />
                    </div>
                  </div>

                  <div className="col-md-12">
                    <div className="form-group">
                      <label>Write Your Message</label>

                      <textarea
                        className="form-control"
                        rows="4"
                        name="cusmessage"
                        value={formData.cusmessage}
                        onChange={handleChange}
                        placeholder="Write Your Message"
                        required
                      ></textarea>
                    </div>
                  </div>

                  <div className="col-md-12">
                    <button className="btn btn-normal" type="submit">
                      Send Your Message
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-12 map">
              <div className="theme-card">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d1605.811957341231!2d25.45976406005396!3d36.3940974010114!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1550912388321"
                  allowfullscreen=""
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default ContactPage
