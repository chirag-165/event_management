import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { eventsAPI } from '../api/api';
import Spinner from '../components/Spinner';
import { formatDateShort } from '../utils/helpers';
import { toast } from 'react-toastify';
import { useSearchParams } from 'react-router-dom';

const ManageEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    venue: '',
    category: '',
    image: '',
  });

  useEffect(() => {
    fetchEvents();
    const editId = searchParams.get('edit');
    if (editId) {
      handleEdit(editId);
    }
  }, [searchParams]);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const response = await eventsAPI.getEvents();
      setEvents(response.data.data || []);
    } catch (error) {
      console.error('Error fetching events:', error);
      toast.error('Failed to fetch events');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = async (id) => {
    try {
      const response = await eventsAPI.getEventById(id);
      const event = response.data.data;
      setEditingEvent(event);
      // Convert date to datetime-local format (YYYY-MM-DDTHH:mm)
      const eventDate = new Date(event.date);
      const year = eventDate.getFullYear();
      const month = String(eventDate.getMonth() + 1).padStart(2, '0');
      const day = String(eventDate.getDate()).padStart(2, '0');
      const hours = String(eventDate.getHours()).padStart(2, '0');
      const minutes = String(eventDate.getMinutes()).padStart(2, '0');
      const dateString = `${year}-${month}-${day}T${hours}:${minutes}`;
      
      setFormData({
        title: event.title,
        description: event.description,
        date: dateString,
        venue: event.venue,
        category: event.category,
        image: event.image || '',
      });
      setShowModal(true);
    } catch (error) {
      console.error('Error fetching event:', error);
      toast.error('Failed to fetch event');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this event?')) {
      return;
    }

    try {
      await eventsAPI.deleteEvent(id);
      toast.success('Event deleted successfully');
      fetchEvents();
    } catch (error) {
      console.error('Error deleting event:', error);
      toast.error('Failed to delete event');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Convert datetime-local string to ISO format for backend
      const submitData = {
        ...formData,
        date: new Date(formData.date).toISOString(),
      };
      
      if (editingEvent) {
        await eventsAPI.updateEvent(editingEvent._id, submitData);
        toast.success('Event updated successfully');
      } else {
        await eventsAPI.createEvent(submitData);
        toast.success('Event created successfully');
      }
      setShowModal(false);
      setEditingEvent(null);
      setFormData({
        title: '',
        description: '',
        date: '',
        venue: '',
        category: '',
        image: '',
      });
      fetchEvents();
    } catch (error) {
      console.error('Error saving event:', error);
      const message = error.response?.data?.message || 'Failed to save event';
      toast.error(message);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingEvent(null);
    setFormData({
      title: '',
      description: '',
      date: '',
      venue: '',
      category: '',
      image: '',
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Manage Events - EventEase</title>
        <meta name="description" content="Manage events - create, update, and delete events." />
      </Helmet>

      <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Manage Events
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Create, update, and delete events
              </p>
            </div>
            <button
              onClick={() => setShowModal(true)}
              className="btn btn-primary"
            >
              Add New Event
            </button>
          </div>

          {/* Events List */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event) => (
              <motion.div
                key={event._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="card"
              >
                {event.image && (
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-48 object-cover rounded-lg mb-4"
                  />
                )}
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  {event.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-2">
                  {formatDateShort(event.date)}
                </p>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {event.venue}
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(event._id)}
                    className="flex-1 btn btn-secondary"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(event._id)}
                    className="flex-1 btn btn-danger"
                  >
                    Delete
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Modal */}
          <AnimatePresence>
            {showModal && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
                onClick={handleCloseModal}
              >
                <motion.div
                  initial={{ scale: 0.9, y: 20 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0.9, y: 20 }}
                  className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
                  onClick={(e) => e.stopPropagation()}
                >
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    {editingEvent ? 'Edit Event' : 'Create New Event'}
                  </h2>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="title" className="label">
                        Title
                      </label>
                      <input
                        type="text"
                        id="title"
                        name="title"
                        required
                        className="input"
                        value={formData.title}
                        onChange={handleChange}
                      />
                    </div>
                    <div>
                      <label htmlFor="description" className="label">
                        Description
                      </label>
                      <textarea
                        id="description"
                        name="description"
                        required
                        rows="4"
                        className="input"
                        value={formData.description}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="date" className="label">
                          Date
                        </label>
                        <input
                          type="datetime-local"
                          id="date"
                          name="date"
                          required
                          className="input"
                          value={formData.date}
                          onChange={handleChange}
                        />
                      </div>
                      <div>
                        <label htmlFor="category" className="label">
                          Category
                        </label>
                        <input
                          type="text"
                          id="category"
                          name="category"
                          required
                          className="input"
                          value={formData.category}
                          onChange={handleChange}
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="venue" className="label">
                        Venue
                      </label>
                      <input
                        type="text"
                        id="venue"
                        name="venue"
                        required
                        className="input"
                        value={formData.venue}
                        onChange={handleChange}
                      />
                    </div>
                    <div>
                      <label htmlFor="image" className="label">
                        Image URL (Optional)
                      </label>
                      <input
                        type="url"
                        id="image"
                        name="image"
                        className="input"
                        value={formData.image}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="submit"
                        className="flex-1 btn btn-primary"
                      >
                        {editingEvent ? 'Update' : 'Create'}
                      </button>
                      <button
                        type="button"
                        onClick={handleCloseModal}
                        className="flex-1 btn btn-secondary"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  );
};

export default ManageEvents;

