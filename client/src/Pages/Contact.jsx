import React, { useState } from "react";
import { useAppContext } from "../Context/AppContext";
import toast from "react-hot-toast";
import { Mail, Phone, MapPin, Send, Clock } from "lucide-react";

const Contact = () => {
  const { axios } = useAppContext();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { data } = await axios.post("/api/contact/send", formData);

      if (data.success) {
        toast.success(data.message);

        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-white to-white py-16 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <span className="inline-block bg-green-100 text-green-700 text-sm font-medium px-4 py-1 rounded-full mb-4">
            We'd love to hear from you
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
            Get in <span className="text-green-600">Touch</span>
          </h1>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">
            Have a question about an order, a product, or just want to say hi?
            Drop us a message and our team will get back to you shortly.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-8 bg-white shadow-xl rounded-3xl overflow-hidden border border-gray-100">
          {/* Left info panel */}
          <div className="md:col-span-2 bg-green-600 text-white p-8 md:p-10 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-green-500 rounded-full opacity-40"></div>
            <div className="absolute bottom-10 -left-10 w-32 h-32 bg-green-700 rounded-full opacity-40"></div>

            <div className="relative z-10">
              <h2 className="text-2xl font-semibold mb-2">
                Contact Information
              </h2>
              <p className="text-green-100 mb-8 text-sm">
                Reach out to us through any of the channels below — we're always
                happy to help.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-white/20 p-3 rounded-xl">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="font-medium">Address</p>
                    <p className="text-green-100 text-sm">
                      123 Green Street, Fresh Market Road, Jaipur, Rajasthan
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-white/20 p-3 rounded-xl">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="font-medium">Phone</p>
                    <p className="text-green-100 text-sm">+91 98765 43210</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-white/20 p-3 rounded-xl">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="font-medium">Email</p>
                    <p className="text-green-100 text-sm">
                      support@greencart.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-white/20 p-3 rounded-xl">
                    <Clock size={20} />
                  </div>
                  <div>
                    <p className="font-medium">Working Hours</p>
                    <p className="text-green-100 text-sm">
                      Mon - Sat: 8:00 AM - 9:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <p className="relative z-10 text-green-100 text-xs mt-10">
              GreenCart — Fresh groceries, delivered with care.
            </p>
          </div>

          {/* Right form panel */}
          <div className="md:col-span-3 p-8 md:p-10">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="flex flex-col">
                  <label className="text-sm font-medium text-gray-600 mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your full name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                  />
                </div>

                <div className="flex flex-col">
                  <label className="text-sm font-medium text-gray-600 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div className="flex flex-col">
                  <label className="text-sm font-medium text-gray-600 mb-1">
                    Phone
                  </label>
                  <input
                    type="text"
                    name="phone"
                    placeholder="+91 00000 00000"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                  />
                </div>

                <div className="flex flex-col">
                  <label className="text-sm font-medium text-gray-600 mb-1">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    placeholder="What's this about?"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                  />
                </div>
              </div>

              <div className="flex flex-col">
                <label className="text-sm font-medium text-gray-600 mb-1">
                  Message
                </label>
                <textarea
                  name="message"
                  placeholder="Write your message here..."
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 disabled:bg-green-400 disabled:cursor-not-allowed text-white py-3 rounded-xl font-medium transition shadow-md hover:shadow-lg"
              >
                {isLoading ? (
                  "Sending..."
                ) : (
                  <>
                    <Send size={18} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
