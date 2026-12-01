import Box from '@mui/material/Box';
import { Outlet, useLocation } from 'react-router-dom';
import BottomNav from './bottom-nav.jsx';
import Footer from './footer.jsx';
import Header from './header.jsx';
import ScrollManager from './scroll-manager.jsx';

/** 모든 페이지의 공통 틀 (상단 메뉴, 본문, 하단 정보, 모바일 하단 메뉴) */
function Layout() {
  const { pathname } = useLocation();

  return (
    <Box
      sx={{
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        /** 모바일 하단 메뉴에 본문이 가리지 않도록 여백 확보 */
        pb: { xs: 'calc(64px + env(safe-area-inset-bottom))', md: 0 },
      }}
    >
      <ScrollManager />
      <Header />
      <Box component='main' key={ pathname } className='page-fade' sx={{ flexGrow: 1 }}>
        <Outlet />
      </Box>
      <Footer />
      <BottomNav />
    </Box>
  );
}

export default Layout;
