import ApartmentOutlinedIcon from '@mui/icons-material/ApartmentOutlined';
import ChairOutlinedIcon from '@mui/icons-material/ChairOutlined';
import ChatOutlinedIcon from '@mui/icons-material/ChatOutlined';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import MeetingRoomOutlinedIcon from '@mui/icons-material/MeetingRoomOutlined';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import Paper from '@mui/material/Paper';
import { Link, useLocation } from 'react-router-dom';
import { mainMenu } from '../../utils/menu.js';

const icons = {
  Home: <HomeOutlinedIcon />,
  Products: <ChairOutlinedIcon />,
  Spaces: <MeetingRoomOutlinedIcon />,
  Projects: <ApartmentOutlinedIcon />,
  Contact: <ChatOutlinedIcon />,
};

/** 모바일 전용 하단 5개 메뉴 */
function BottomNav() {
  const { pathname } = useLocation();
  const section = `/${pathname.split('/')[1]}`;

  return (
    <Paper
      component='nav'
      aria-label='하단 메뉴'
      square
      elevation={ 0 }
      sx={{
        display: { md: 'none' },
        position: 'fixed',
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 'appBar',
        borderTop: 1,
        borderColor: 'divider',
        pb: 'env(safe-area-inset-bottom)',
      }}
    >
      <BottomNavigation showLabels value={ section } sx={{ height: 63 }}>
        { mainMenu.map((item) => (
          <BottomNavigationAction
            key={ item.to }
            component={ Link }
            to={ item.to }
            value={ item.to }
            label={ item.label }
            icon={ icons[item.label] }
            sx={{ minWidth: 0, px: 0 }}
          />
        )) }
      </BottomNavigation>
    </Paper>
  );
}

export default BottomNav;
