import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Menu,
  MenuItem,
  Button,
} from '@mui/material';
import {
  AccountCircle as AccountCircleIcon,
  Menu as MenuIcon,
  Logout as LogoutIcon,
  Home as HomeIcon,
} from '@mui/icons-material';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [anchorEl, setAnchorEl] = useState(null);
  const userName = '山田 太郎'; // モックデータ

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleMenuClose();
    navigate('/login');
  };

  const handleMenuClick = (path) => {
    handleMenuClose();
    navigate(path);
  };

  const menuItems = [
    { title: '食材管理', path: '/ingredients' },
    { title: '在庫管理', path: '/inventory' },
    { title: 'メニュー管理', path: '/menus' },
    { title: '注文管理', path: '/orders' },
    { title: 'レシピ管理', path: '/recipes' },
    { title: '設定', path: '/settings' },
  ];

  // ログイン画面では表示しない
  if (location.pathname === '/login') {
    return null;
  }

  return (
    <AppBar position="static" elevation={0} sx={{ borderBottom: '1px solid #e0e0e0' }}>
      <Toolbar>
        <IconButton
          size="large"
          edge="start"
          color="inherit"
          aria-label="menu"
          onClick={handleMenuOpen}
          disableRipple
          sx={{ mr: 2, borderRadius: 0 }}
        >
          <MenuIcon />
        </IconButton>
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
        >
          <MenuItem onClick={() => handleMenuClick('/menu')}>
            <HomeIcon sx={{ mr: 1 }} />
            メニュー
          </MenuItem>
          {menuItems.map((item) => (
            <MenuItem key={item.path} onClick={() => handleMenuClick(item.path)}>
              {item.title}
            </MenuItem>
          ))}
        </Menu>

        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          ハンバーガーショップ管理システム
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <AccountCircleIcon />
          <Typography variant="body1" sx={{ display: { xs: 'none', sm: 'block' } }}>
            {userName}
          </Typography>
          <Button
            color="inherit"
            startIcon={<LogoutIcon />}
            onClick={handleLogout}
            disableRipple
            sx={{ ml: 2, borderRadius: 0 }}
          >
            <Typography sx={{ display: { xs: 'none', sm: 'block' } }}>
              ログアウト
            </Typography>
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;

