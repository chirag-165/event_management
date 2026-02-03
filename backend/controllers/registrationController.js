import Registration from '../models/Registration.js';
import Event from '../models/Event.js';
import AuditLog from '../models/AuditLog.js';

/**
 * @desc    Register for an event
 * @route   POST /api/registrations
 * @access  Protected (Authenticated users)
 */
export const registerForEvent = async (req, res, next) => {
  try {
    const { eventId, name, email, phone } = req.body;

    // Validate input
    if (!eventId || !name || !email || !phone) {
      return res.status(400).json({
        success: false,
        message: 'Please provide eventId, name, email, and phone',
      });
    }

    // Check if event exists
    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found',
      });
    }

    // Check if already registered
    const existingRegistration = await Registration.findOne({
      user: req.user.id,
      event: eventId,
    });

    if (existingRegistration) {
      return res.status(400).json({
        success: false,
        message: 'You are already registered for this event',
      });
    }

    // Create registration
    const registration = await Registration.create({
      user: req.user.id,
      event: eventId,
      name,
      email: email.toLowerCase(),
      phone,
    });

    // Create audit log
    await AuditLog.create({
      action: 'register_event',
      performedBy: req.user.id,
      details: {
        eventId: eventId,
        eventTitle: event.title,
        registrationId: registration._id,
      },
    });

    console.log(`✅ User ${req.user.id} registered for event: ${event.title}`);

    // Populate event and user details
    await registration.populate('event', 'title date venue');
    await registration.populate('user', 'name email');

    res.status(201).json({
      success: true,
      message: 'Registered for event successfully',
      data: registration,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all registrations
 * @route   GET /api/registrations
 * @access  Admin only
 */
export const getRegistrations = async (req, res, next) => {
  try {
    const registrations = await Registration.find()
      .populate('user', 'name email role')
      .populate('event', 'title date venue category')
      .sort({ createdAt: -1 });

    console.log(`📋 Retrieved ${registrations.length} registrations`);

    res.status(200).json({
      success: true,
      count: registrations.length,
      data: registrations,
    });
  } catch (error) {
    next(error);
  }
};


