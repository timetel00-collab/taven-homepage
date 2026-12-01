import { useState } from 'react';
import MenuIcon from '@mui/icons-material/Menu';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Toolbar from '@mui/material/Toolbar';
import { Link } from 'react-router-dom';
import { mainMenu, subMenu } from '../../utils/menu.js';
import { headingFont } from '../../theme.js';

/** 상단 메뉴. 모바일은 햄버거 메뉴, PC는 가로 메뉴 */
function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const allMenu = [...mainMenu, ...subMenu];

  return (
    <AppBar position='sticky' color='inherit' elevation={ 0 } sx={{ borderBottom: 1, borderColor: 'divider' }}>
      <Container maxWidth='xl' sx={{ px: { xs: 2, md: 3 } }}>
        <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
          <Box
            component={ Link }
            to='/'
            aria-label='TAVEN 홈'
            sx={{
              display: 'flex',
              alignItems: 'center',
              minHeight: 44,
              color: 'primary.main',
              textDecoration: 'none',
              fontFamily: headingFont,
              fontSize: '1.5rem',
              letterSpacing: '0.24em',
            }}
          >
            TAVEN
          </Box>
          <Box component='nav' aria-label='상단 메뉴' sx={{ display: { xs: 'none', md: 'flex' }, gap: 1 }}>
            { allMenu.slice(1).map((item) => (
              <Button key={ item.to } component={ Link } to={ item.to } color='inherit'>
                { item.label }
              </Button>
            )) }
          </Box>
          <IconButton
            aria-label='메뉴 열기'
            onClick={ () => setIsOpen(true) }
            sx={{ display: { md: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </Container>
      <Drawer anchor='right' open={ isOpen } onClose={ () => setIsOpen(false) }>
        <List component='nav' aria-label='전체 메뉴' sx={{ width: 260, pt: 3 }}>
          { allMenu.map((item) => (
            <ListItemButton
              key={ item.to }
              component={ Link }
              to={ item.to }
              onClick={ () => setIsOpen(false) }
              sx={{ minHeight: 56, px: 4 }}
            >
              <ListItemText primary={ item.label } />
            </ListItemButton>
          )) }
        </List>
      </Drawer>
    </AppBar>
  );
}

export default Header;
