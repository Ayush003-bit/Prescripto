
 import React from 'react'
 import Login from './Pages/Login'
 import { ToastContainer, toast } from 'react-toastify';
 import 'react-toastify/dist/ReactToastify.css';
import { useContext } from 'react';
import { AdminContext } from './Context/AdminContext';
import { Navbar } from './Components/Navbar';
import Sidebar from './Components/Sidebar';
import {Routes, Route} from 'react-router-dom'
import Dashboard from './Pages/Admin/Dashboard';
import AllAppointment from './Pages/Admin/AllAppointment';
import AddDoctor from './Pages/Admin/AddDoctor';
import DoctorsList from './Pages/Admin/DoctorsList';

 export function App() {

   const {aToken} = useContext(AdminContext);

      return aToken ?(
        <div className='bg-[#F8F9FD]'>

       
       <ToastContainer/>
       <Navbar/>

          <div className='flex items-start'>
             <Sidebar/>

             <Routes>
                <Route path='/' element={<></>} />
                <Route path='/admin-dashboard' element={<Dashboard/>} />
                <Route path='/all-appointments' element={<AllAppointment/>} />
                <Route path='/add-doctor' element={<AddDoctor/>} />
                <Route path='/doctor-list' element={<DoctorsList/>} />
             </Routes>
          </div>

        </div>

        
      ) : (
        <>
        <Login/>
       <ToastContainer/>
        </>
      )
 }

 export default App