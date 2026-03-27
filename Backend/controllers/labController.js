import MedicalRecord from '../models/MedicalRecord.js';
import logger from '../config/logger.js';

// 🧪 Get Pending Tests
export const getPendingTests = async (req, res) => {
  try {
    const records = await MedicalRecord.find({
      'tests.status': 'pending'
    }).populate('patient', 'name email');

    logger.info({
      event: 'LAB_VIEW_PENDING',
      user: req.user.uniqueId
    });

    res.json(records);
  } catch (error) {
    logger.error(error.message);
    res.status(500).json({ message: 'Server Error' });
  }
};

// 📤 Upload Report
export const uploadReport = async (req, res) => {
  try {
    const { recordId, testIndex } = req.body;

    const record = await MedicalRecord.findById(recordId);

    if (!record) {
      return res.status(404).json({ message: 'Record not found' });
    }

    // Update test
    record.tests[testIndex].reportUrl = req.file.path;
    record.tests[testIndex].status = 'completed';

    await record.save();

    logger.info({
      event: 'REPORT_UPLOADED',
      lab: req.user.uniqueId,
      recordId
    });

    res.json({ message: 'Report uploaded successfully', record });
  } catch (error) {
    logger.error(error.message);
    res.status(500).json({ message: 'Server Error' });
  }
};