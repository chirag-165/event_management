import Event from '../models/Event.js';

/**
 * @desc    Create new event
 * @route   POST /api/events
 * @access  Admin only
 */
export const createEvent = async (req, res, next) => {
  try {
    const { title, description, date, venue, category, image } = req.body;

    // Validate required fields
    if (!title || !description || !date || !venue || !category) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields: title, description, date, venue, category',
      });
    }

    // Create event
    const event = await Event.create({
      title,
      description,
      date,
      venue,
      category,
      image: image || null,
      createdBy: req.user.id,
    });

    console.log(`✅ Event created: ${event.title} by ${req.user.id}`);

    res.status(201).json({
      success: true,
      message: 'Event created successfully',
      data: event,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all events
 * @route   GET /api/events
 * @access  Public
 */
export const getEvents = async (req, res, next) => {
  try {
    const events = await Event.find()
      .populate('createdBy', 'name email')
      .sort({ date: 1 });

    console.log(`📋 Retrieved ${events.length} events`);

    res.status(200).json({
      success: true,
      count: events.length,
      data: events,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single event by ID
 * @route   GET /api/events/:id
 * @access  Public
 */
export const getEventById = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id).populate('createdBy', 'name email');

    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found',
      });
    }

    console.log(`📋 Retrieved event: ${event.title}`);

    res.status(200).json({
      success: true,
      data: event,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update event
 * @route   PUT /api/events/:id
 * @access  Admin only
 */
export const updateEvent = async (req, res, next) => {
  try {
    const { title, description, date, venue, category, image } = req.body;

    let event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found',
      });
    }

    // Update event
    event = await Event.findByIdAndUpdate(
      req.params.id,
      {
        title: title || event.title,
        description: description || event.description,
        date: date || event.date,
        venue: venue || event.venue,
        category: category || event.category,
        image: image !== undefined ? image : event.image,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    console.log(`✅ Event updated: ${event.title}`);

    res.status(200).json({
      success: true,
      message: 'Event updated successfully',
      data: event,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete event
 * @route   DELETE /api/events/:id
 * @access  Admin only
 */
export const deleteEvent = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: 'Event not found',
      });
    }

    await Event.findByIdAndDelete(req.params.id);

    console.log(`✅ Event deleted: ${event.title}`);

    res.status(200).json({
      success: true,
      message: 'Event deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};


