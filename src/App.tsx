/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { getDatabase, saveDatabase } from './data/initialState';
import { TPQDatabase, CurrentUser } from './types';
import Login from './components/auth/Login';
import SuperadminDashboard from './components/superadmin/SuperadminDashboard';
import AdminDashboard from './components/admin/AdminDashboard';
import StudentPortal from './components/student/StudentPortal';

export default function App() {
  const [database, setDatabase] = useState<TPQDatabase>(() => getDatabase());
  const [currentUser, setCurrentUser] = useState<CurrentUser>(null);

  // Synchronize state changes to localStorage
  const handleUpdateDatabase = (newDb: TPQDatabase) => {
    setDatabase(newDb);
    saveDatabase(newDb);
  };

  const handleLoginSuccess = (userObj: CurrentUser) => {
    setCurrentUser(userObj);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const showMobileFrame = currentUser === null || currentUser.role === 'murid';

  return (
    <div className={`text-[#4F4A45] ${showMobileFrame ? 'min-h-screen bg-[#F4F1EA] flex items-center justify-center md:py-6' : 'min-h-screen bg-slate-50'}`}>
      {showMobileFrame ? (
        <div className="w-full h-screen md:h-[840px] md:max-h-[95vh] md:max-w-[425px] md:rounded-[42px] md:border-[10px] md:border-[#3A4D39] md:shadow-2xl bg-[#FDFBF7] flex flex-col relative overflow-hidden">
          {/* Realistic Notch Cutout - Only visible on desktop/emulator preview */}
          <div className="hidden md:flex absolute top-2.5 left-1/2 -translate-x-1/2 w-28 h-4 bg-[#3A4D39] rounded-full z-50 items-center justify-center opacity-90">
            <div className="w-1.5 h-1.5 rounded-full bg-white/20 mr-2" />
            <div className="w-8 h-1 bg-white/20 rounded-full" />
          </div>
          
          <div className="flex-grow flex flex-col h-full overflow-hidden">
            {currentUser === null ? (
              <Login 
                database={database} 
                onLoginSuccess={handleLoginSuccess} 
              />
            ) : (
              <StudentPortal 
                database={database}
                currentUser={currentUser.data} 
                onLogout={handleLogout}
              />
            )}
          </div>
        </div>
      ) : (
        <>
          {currentUser.role === 'superadmin' && (
            <SuperadminDashboard 
              database={database}
              onUpdateDatabase={handleUpdateDatabase}
              adminUser={currentUser.data} 
              onLogout={handleLogout}
            />
          )}

          {currentUser.role === 'admin' && (
            <AdminDashboard 
              database={database}
              onUpdateDatabase={handleUpdateDatabase}
              currentUser={currentUser.data} 
              onLogout={handleLogout}
            />
          )}
        </>
      )}
    </div>
  );
}
