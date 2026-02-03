import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { eventsAPI } from '../api/api';
import { useAuth } from '../context/AuthContext';
import Spinner from '../components/Spinner';
import { formatDate, isPastDate } from '../utils/helpers';
import { toast } from 'react-toastify';

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvent();
  }, [id]);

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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  if (!event) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Event not found
          </h2>
          <Link to="/events" className="btn btn-primary">
            Back to Events
          </Link>
        </div>
      </div>
    );
  }

  const isPast = isPastDate(event.date);

  return (
    <>
      <Helmet>
        <title>{event.title} - EventEase</title>
        <meta name="description" content={event.description} />
      </Helmet>

      <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Back Button */}
            <Link
              to="/events"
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
              Back to Events
            </Link>

            {/* Event Image */}
            {event.image && (
              <img
                src={event.image}
                alt={event.title}
                className="w-full h-96 object-cover rounded-lg mb-6"
              />
            )}

            {/* Event Details */}
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    isPast
                      ? 'bg-gray-200 text-gray-600 dark:bg-gray-700 dark:text-gray-400'
                      : 'bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-200'
                  }`}
                >
                  {event.category}
                </span>
                {isPast && (
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    Past Event
                  </span>
                )}
              </div>

              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                {event.title}
              </h1>

              <div className="space-y-4 mb-6">
                <div className="flex items-center text-gray-600 dark:text-gray-400">
                  <svg
                    className="w-6 h-6 mr-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  {formatDate(event.date)}
                </div>
                <div className="flex items-center text-gray-600 dark:text-gray-400">
                  <svg
                    className="w-6 h-6 mr-3"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  {event.venue}
                </div>
                {event.createdBy && (
                  <div className="flex items-center text-gray-600 dark:text-gray-400">
                    <svg
                      className="w-6 h-6 mr-3"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                    Organized by {event.createdBy.name || event.createdBy.email}
                  </div>
                )}
              </div>

              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  Description
                </h2>
                <p className="text-gray-600 dark:text-gray-400 whitespace-pre-line">
                  {event.description}
                </p>
              </div>

              {/* Register Button */}
              {user && !isPast && (
                <Link
                  to={`/register/${event._id}`}
                  className="btn btn-primary w-full text-center"
                >
                  Register for Event
                </Link>
              )}
              {!user && !isPast && (
                <Link
                  to="/signin"
                  className="btn btn-primary w-full text-center"
                >
                  Sign In to Register
                </Link>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default EventDetails;

