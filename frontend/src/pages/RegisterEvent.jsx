import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { eventsAPI, registrationsAPI } from '../api/api';
import Spinner from '../components/Spinner';
import { useAuth } from '../context/AuthContext';
import { formatDate } from '../utils/helpers';
import { toast } from 'react-toastify';

const RegisterEvent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });

  useEffect(() => {
    fetchEvent();
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        phone: '',
      });
    }
  }, [id, user]);

  const fetchEvent = async () => {
    try {
      setLoading(true);
      const response = await eventsAPI.getEventById(id);
      setEvent(response.data.data);
    } catch (error) {
      console.error('Error fetching event:', error);
      toast.error('Event not found');
      navigate('/events');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    // Validation
    if (!formData.name || !formData.email || !formData.phone) {
      toast.error('Please fill in all fields');
      setSubmitting(false);
      return;
    }

    try {
      await registrationsAPI.registerForEvent({
        eventId: id,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
      });
      toast.success('Successfully registered for event!');
      toast.info('A confirmation email will be sent to your email address.');
      navigate(`/events/${id}`);
    } catch (error) {
      console.error('Error registering for event:', error);
      const message = error.response?.data?.message || 'Failed to register for event';
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!event) {
    return null;
  }

  return (
    <>
      <Helmet>
        <title>Register for {event.title} - EventEase</title>
        <meta name="description" content={`Register for ${event.title}`} />
      </Helmet>

      <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Back Button */}
            <Link
              to={`/events/${id}`}
              className="inline-flex items-center text-primary-600 hover:text-primary-700 dark:text-primary-400 mb-6"
            >
              <svg
                className="w-5 h-5 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
              Back to Event
            </Link>

            {/* Event Info */}
            <div className="card mb-6">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Register for {event.title}
              </h1>
              <div className="space-y-2 text-gray-600 dark:text-gray-400">
                <p>
                  <strong>Date:</strong> {formatDate(event.date)}
                </p>
                <p>
                  <strong>Venue:</strong> {event.venue}
                </p>
                <p>
                  <strong>Category:</strong> {event.category}
                </p>
              </div>
            </div>

            {/* Registration Form */}
            <div className="card">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Registration Information
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="label">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="input"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="label">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="input"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="label">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    className="input"
                    placeholder="Enter your phone number"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitting ? 'Registering...' : 'Register for Event'}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default RegisterEvent;

