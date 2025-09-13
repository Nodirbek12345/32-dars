import { memo, useEffect,useState } from 'react';
import Sidebar from './components/Sidebar';
import { Outlet } from 'react-router-dom';
import { useAuth } from '../features/auth/service/useAuth';
import { useDispatch } from 'react-redux';
import { removeToken } from '../features/auth/store/authSlice';import { Button  } from 'antd';
import {MenuFoldOutlined,
  MenuUnfoldOutlined} from '@ant-design/icons'

const DashboardLayout = () => {
    const [collapsed, setCollapsed] = useState<boolean>(false);
  const {getAuthMe} = useAuth()
  const {isError, data: user } = getAuthMe()
  const dis = useDispatch()
  
  useEffect(()=>{
    if(isError){
      dis(removeToken())
    }
  }, [isError])
  return (
    <div className="flex ">
      <Sidebar collapsed={collapsed} data={user?.data}/>
      <main className='flex-1'>
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{
              fontSize: '16px',
              width: 64,
              height: 64,
            }}
          />
      
        <Outlet/>
      </main>
    </div>
  );
};

export default memo(DashboardLayout);