import React, { useContext } from 'react'
import { UserContext } from '../../context/userContext'
import Navbar from './Navbar';
import SideMenu from './SideMenu';

const DashboardLayout = ({children, activeMenu}) => {
    const {user} = useContext(UserContext);
  return (
    <div className="">
      <Navbar aciveMenu={activeMenu} />

      {user && (
        <div className="flex">
          <div className="max-[720px]:hidden">
            <SideMenu activeMenu={activeMenu} />
          </div>

          <div className="grow mx-5 pb-5">{children}</div>
        </div>
      )}
    </div>
  )
}

export default DashboardLayout