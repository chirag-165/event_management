import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { formatDateShort, isPastDate } from '../utils/helpers';
import { useAuth } from '../context/AuthContext';

const EventCard = ({ event }) => {
  const { user, isAdmin } = useAuth();
  const isPast = isPastDate(event.date);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="card overflow-hidden"
    >
      {event.image && (
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-48 object-cover"
        />
      )}
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${
              isPast
                ? 'bg-gray-200 text-gray-600 dark:bg-gray-700 dark:text-gray-400'
                : 'bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-200'
            }`}
          >
            {event.category}
          </span>
          {isPast && (
            <span className="text-xs text-gray-500 dark:text-gray-400">
              Past Event
            </span>
          )}
        </div>
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
          {event.title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
          {event.description}
        </p>
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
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
                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            {formatDateShort(event.date)}
          </div>
          <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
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
        </div>
        <div className="flex gap-2">
          <Link
            to={`/events/${event._id}`}
            className="flex-1 btn btn-primary text-center"
          >
            View Details
          </Link>
          {isAdmin() && (
            <Link
              to={`/manage-events?edit=${event._id}`}
              className="btn btn-secondary"
            >
              Edit
            </Link>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default EventCard;


