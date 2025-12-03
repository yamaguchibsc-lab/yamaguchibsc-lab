import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Link,
  Container,
  Avatar,
} from '@mui/material';
import { Fastfood as FastfoodIcon } from '@mui/icons-material';

const LoginPage = () => {
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // ログイン処理（モック）
    navigate('/menu');
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#f5f5f5',
      }}
    >
      <Container maxWidth="sm">
        <Card
          elevation={0}
          sx={{
            padding: 4,
            borderRadius: 0,
            border: '1px solid #e0e0e0',
          }}
        >
          <CardContent>
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                mb: 4,
              }}
            >
              <Avatar
                sx={{
                  width: 80,
                  height: 80,
                  bgcolor: 'primary.main',
                  mb: 2,
                }}
              >
                <FastfoodIcon sx={{ fontSize: 50 }} />
              </Avatar>
              <Typography variant="h4" component="h1" gutterBottom>
                ハンバーガーショップ管理システム
              </Typography>
              <Typography variant="body2" color="text.secondary">
                ログインしてください
              </Typography>
            </Box>

            <Box component="form" onSubmit={handleLogin}>
              <TextField
                fullWidth
                label="ユーザーID"
                variant="outlined"
                margin="normal"
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                required
                autoFocus
              />
              <TextField
                fullWidth
                label="パスワード"
                type="password"
                variant="outlined"
                margin="normal"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                size="large"
                disableRipple
                sx={{
                  mt: 3,
                  mb: 2,
                  py: 1.5,
                  borderRadius: 0,
                  bgcolor: 'primary.main',
                  boxShadow: 'none',
                  '&:hover': {
                    bgcolor: '#1976D2',
                    boxShadow: 'none',
                  },
                }}
              >
                ログイン
              </Button>

              <Box sx={{ textAlign: 'center' }}>
                <Link
                  href="#"
                  variant="body2"
                  onClick={(e) => {
                    e.preventDefault();
                    alert('パスワードリセット機能は実装されていません');
                  }}
                  sx={{
                    textDecoration: 'none',
                    '&:hover': {
                      textDecoration: 'underline',
                    },
                  }}
                >
                  パスワードを忘れた場合
                </Link>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};

export default LoginPage;

