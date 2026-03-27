import MedicalRecord from '../models/MedicalRecord.js';
import logger from '../config/logger.js';

// 💊 Get All Prescriptions
export const getPrescriptions = async (req, res) => {
  try {
    const records = await MedicalRecord.find()
      .populate('patient', 'name email')
      .populate('doctor', 'name email');

    logger.info({
      event: 'PHARMACY_VIEW',
      user: req.user.uniqueId
    });

    res.json(records);
  } catch (error) {
    logger.error(error.message);
    res.status(500).json({ message: 'Server Error' });
  }
};

// 💊 Mark Medicine as Dispensed
export const markAsDispensed = async (req, res) => {
  try {
    const { recordId, medicineIndex } = req.body;

    const record = await MedicalRecord.findById(recordId);

    if (!record) {
      return res.status(404).json({ message: 'Record not found' });
    }

    // Mark medicine as dispensed
    record.prescription[medicineIndex].status = 'dispensed';

    await record.save();

    logger.info({
      event: 'MEDICINE_DISPENSED',
      pharmacy: req.user.uniqueId,
      recordId
    });

    res.json({ message: 'Medicine dispensed', record });
  } catch (error) {
    logger.error(error.message);
    res.status(500).json({ message: 'Server Error' });
  }
};