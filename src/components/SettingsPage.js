import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Paper,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  TextField,
  Switch,
  FormControlLabel,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Avatar,
  IconButton,
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  Save as SaveIcon,
  Person as PersonIcon,
  Notifications as NotificationsIcon,
  Security as SecurityIcon,
  Language as LanguageIcon,
  Palette as PaletteIcon,
  Storage as StorageIcon,
} from '@mui/icons-material';

const SettingsPage = () => {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    sms: false,
  });
  const [theme, setTheme] = useState('light');
  const [language, setLanguage] = useState('ja');

  const handleSave = () => {
    alert('設定を保存しました');
  };

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f5f5f5', pb: 4 }}>
      <Container maxWidth="lg" sx={{ pt: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
          <Typography variant="h4" component="h1">
            設定
          </Typography>
          <Button
            variant="outlined"
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate('/menu')}
          >
            メニューに戻る
          </Button>
        </Box>

        <Grid container spacing={3}>
          {/* アカウント設定 */}
          <Grid item xs={12} md={6}>
            <Card elevation={0} sx={{ borderRadius: 0, border: '1px solid #e0e0e0' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <PersonIcon sx={{ mr: 1, fontSize: 30 }} color="primary" />
                  <Typography variant="h6">アカウント設定</Typography>
                </Box>
                <Divider sx={{ mb: 3 }} />
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                    <Avatar sx={{ width: 64, height: 64 }}>
                      <PersonIcon />
                    </Avatar>
                    <Button variant="outlined" size="small">
                      画像を変更
                    </Button>
                  </Box>
                  <TextField
                    fullWidth
                    label="ユーザー名"
                    defaultValue="山田 太郎"
                    variant="outlined"
                  />
                  <TextField
                    fullWidth
                    label="メールアドレス"
                    defaultValue="yamada@example.com"
                    variant="outlined"
                  />
                  <TextField
                    fullWidth
                    label="電話番号"
                    defaultValue="090-1234-5678"
                    variant="outlined"
                  />
                  <Button
                    variant="contained"
                    startIcon={<SaveIcon />}
                    onClick={handleSave}
                    sx={{ mt: 2 }}
                  >
                    保存
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* 通知設定 */}
          <Grid item xs={12} md={6}>
            <Card elevation={0} sx={{ borderRadius: 0, border: '1px solid #e0e0e0' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <NotificationsIcon sx={{ mr: 1, fontSize: 30 }} color="primary" />
                  <Typography variant="h6">通知設定</Typography>
                </Box>
                <Divider sx={{ mb: 3 }} />
                <List>
                  <ListItem>
                    <ListItemText
                      primary="メール通知"
                      secondary="重要な更新をメールで受け取る"
                    />
                    <ListItemSecondaryAction>
                      <Switch
                        checked={notifications.email}
                        onChange={(e) =>
                          setNotifications({ ...notifications, email: e.target.checked })
                        }
                      />
                    </ListItemSecondaryAction>
                  </ListItem>
                  <ListItem>
                    <ListItemText
                      primary="プッシュ通知"
                      secondary="ブラウザのプッシュ通知を受け取る"
                    />
                    <ListItemSecondaryAction>
                      <Switch
                        checked={notifications.push}
                        onChange={(e) =>
                          setNotifications({ ...notifications, push: e.target.checked })
                        }
                      />
                    </ListItemSecondaryAction>
                  </ListItem>
                  <ListItem>
                    <ListItemText
                      primary="SMS通知"
                      secondary="緊急時のみSMSで通知を受け取る"
                    />
                    <ListItemSecondaryAction>
                      <Switch
                        checked={notifications.sms}
                        onChange={(e) =>
                          setNotifications({ ...notifications, sms: e.target.checked })
                        }
                      />
                    </ListItemSecondaryAction>
                  </ListItem>
                </List>
                <Button
                  variant="contained"
                  startIcon={<SaveIcon />}
                  onClick={handleSave}
                  sx={{ mt: 2, width: '100%' }}
                >
                  保存
                </Button>
              </CardContent>
            </Card>
          </Grid>

          {/* セキュリティ設定 */}
          <Grid item xs={12} md={6}>
            <Card elevation={0} sx={{ borderRadius: 0, border: '1px solid #e0e0e0' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <SecurityIcon sx={{ mr: 1, fontSize: 30 }} color="primary" />
                  <Typography variant="h6">セキュリティ設定</Typography>
                </Box>
                <Divider sx={{ mb: 3 }} />
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Button variant="outlined" fullWidth>
                    パスワードを変更
                  </Button>
                  <Button variant="outlined" fullWidth>
                    二要素認証を設定
                  </Button>
                  <FormControlLabel
                    control={<Switch defaultChecked />}
                    label="ログイン履歴を記録する"
                  />
                  <FormControlLabel
                    control={<Switch />}
                    label="セッションタイムアウトを有効にする"
                  />
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* 表示設定 */}
          <Grid item xs={12} md={6}>
            <Card elevation={0} sx={{ borderRadius: 0, border: '1px solid #e0e0e0' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <PaletteIcon sx={{ mr: 1, fontSize: 30 }} color="primary" />
                  <Typography variant="h6">表示設定</Typography>
                </Box>
                <Divider sx={{ mb: 3 }} />
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <FormControl fullWidth>
                    <InputLabel>テーマ</InputLabel>
                    <Select
                      value={theme}
                      label="テーマ"
                      onChange={(e) => setTheme(e.target.value)}
                    >
                      <MenuItem value="light">ライト</MenuItem>
                      <MenuItem value="dark">ダーク</MenuItem>
                      <MenuItem value="auto">自動</MenuItem>
                    </Select>
                  </FormControl>
                  <FormControl fullWidth>
                    <InputLabel>言語</InputLabel>
                    <Select
                      value={language}
                      label="言語"
                      onChange={(e) => setLanguage(e.target.value)}
                    >
                      <MenuItem value="ja">日本語</MenuItem>
                      <MenuItem value="en">English</MenuItem>
                      <MenuItem value="zh">中文</MenuItem>
                    </Select>
                  </FormControl>
                  <FormControlLabel
                    control={<Switch defaultChecked />}
                    label="アニメーションを有効にする"
                  />
                  <Button
                    variant="contained"
                    startIcon={<SaveIcon />}
                    onClick={handleSave}
                    sx={{ mt: 2 }}
                  >
                    保存
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* データ管理 */}
          <Grid item xs={12}>
            <Card elevation={0} sx={{ borderRadius: 0, border: '1px solid #e0e0e0' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <StorageIcon sx={{ mr: 1, fontSize: 30 }} color="primary" />
                  <Typography variant="h6">データ管理</Typography>
                </Box>
                <Divider sx={{ mb: 3 }} />
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6} md={3}>
                    <Button variant="outlined" fullWidth>
                      データをエクスポート
                    </Button>
                  </Grid>
                  <Grid item xs={12} sm={6} md={3}>
                    <Button variant="outlined" fullWidth>
                      データをインポート
                    </Button>
                  </Grid>
                  <Grid item xs={12} sm={6} md={3}>
                    <Button variant="outlined" fullWidth color="warning">
                      キャッシュをクリア
                    </Button>
                  </Grid>
                  <Grid item xs={12} sm={6} md={3}>
                    <Button variant="outlined" fullWidth color="error">
                      全データを削除
                    </Button>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default SettingsPage;

