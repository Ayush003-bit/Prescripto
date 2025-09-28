
import express from 'express'
import { addDoctor, allDoctors, loginAdmin, appointmentsAdmin, cancelAppointments, adminDashboard } from '../Controllers/adminControllers.js'
import upload from '../middlewares/multer.js'
import authAdmin from '../middlewares/authAdmin.js';
import { changeAvailability } from '../Controllers/doctorControllers.js';









const adminRouter = express.Router();

adminRouter.post('/add-doctor', authAdmin,upload.single('image'),addDoctor);
adminRouter.post('/login', loginAdmin);
adminRouter.post('/all-doctors', authAdmin, allDoctors);
adminRouter.post('/change-availability', authAdmin, changeAvailability);
adminRouter.get('/appointments', authAdmin, appointmentsAdmin);
adminRouter.post('/cancel-appointments', authAdmin, cancelAppointments );
adminRouter.get('/dashboard', authAdmin, adminDashboard);



export default adminRouter;