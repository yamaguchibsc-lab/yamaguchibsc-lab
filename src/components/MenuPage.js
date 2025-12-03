import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActionArea,
  LinearProgress,
  Chip,
  Fade,
  Grow,
  Zoom,
} from '@mui/material';
import {
  Inventory as InventoryIcon,
  Storage as StorageIcon,
  RestaurantMenu as RestaurantMenuIcon,
  ShoppingCart as ShoppingCartIcon,
  MenuBook as MenuBookIcon,
  Settings as SettingsIcon,
  EmojiEvents as EmojiEventsIcon,
  TrendingUp as TrendingUpIcon,
  Star as StarIcon,
  LocalFireDepartment as LocalFireDepartmentIcon,
} from '@mui/icons-material';

const menuItems = [
  {
    title: '食材管理',
    icon: <InventoryIcon sx={{ fontSize: 60 }} />,
    color: '#1976d2',
    path: '/ingredients',
  },
  {
    title: '在庫管理',
    icon: <StorageIcon sx={{ fontSize: 60 }} />,
    color: '#388e3c',
    path: '/inventory',
  },
  {
    title: 'メニュー管理',
    icon: <RestaurantMenuIcon sx={{ fontSize: 60 }} />,
    color: '#f57c00',
    path: '/menus',
  },
  {
    title: '注文管理',
    icon: <ShoppingCartIcon sx={{ fontSize: 60 }} />,
    color: '#7b1fa2',
    path: '/orders',
  },
  {
    title: 'レシピ管理',
    icon: <MenuBookIcon sx={{ fontSize: 60 }} />,
    color: '#c2185b',
    path: '/recipes',
  },
  {
    title: '設定',
    icon: <SettingsIcon sx={{ fontSize: 60 }} />,
    color: '#455a64',
    path: '/settings',
  },
];

const MenuPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [showWelcome, setShowWelcome] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  // ログイン直後の判定（初回訪問時）
  useEffect(() => {
    const isFirstVisit = !sessionStorage.getItem('hasVisitedMenu');
    if (isFirstVisit) {
      sessionStorage.setItem('hasVisitedMenu', 'true');
      setShowWelcome(true);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
    }
  }, []);

  // 時間帯に応じた挨拶
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'おはようございます！';
    if (hour < 18) return 'こんにちは！';
    return 'こんばんは！';
  };

  // ランダムな励ましメッセージ
  const motivationalMessages = [
    '今日も素晴らしい1日になりますように！🍔',
    'お客様に最高の笑顔を届けましょう！✨',
    'あなたの頑張りがお店を輝かせます！🌟',
    '今日も美味しいハンバーガーを作りましょう！👨‍🍳',
    'チームワークで今日も頑張りましょう！💪',
    'お客様の笑顔が私たちの原動力です！😊',
  ];

  const [motivationalMessage] = useState(
    motivationalMessages[Math.floor(Math.random() * motivationalMessages.length)]
  );

  // モックデータ：今日の売上目標と達成率
  const todaySales = {
    target: 100000,
    current: Math.floor(Math.random() * 120000) + 50000,
    yesterday: 95000,
  };
  const achievementRate = Math.min((todaySales.current / todaySales.target) * 100, 100);
  const isOverTarget = todaySales.current > todaySales.target;

  // 今日のおすすめメニュー
  const recommendedMenus = [
    { name: 'チーズバーガー', sales: 45, icon: '🍔' },
    { name: 'ダブルバーガー', sales: 32, icon: '🍔' },
    { name: 'フライドポテト', sales: 78, icon: '🍟' },
  ];

  // 達成バッジ
  const badges = [];
  if (isOverTarget) badges.push({ name: '目標達成', icon: <EmojiEventsIcon />, color: 'gold' });
  if (todaySales.current > todaySales.yesterday) badges.push({ name: '昨日超え', icon: <TrendingUpIcon />, color: 'green' });
  if (achievementRate > 80) badges.push({ name: '好調', icon: <StarIcon />, color: 'orange' });

  return (
    <Box sx={{ flexGrow: 1, minHeight: '100vh', backgroundColor: '#f5f5f5', position: 'relative' }}>
      {/* 紙吹雪エフェクト（ログイン直後のみ） */}
      {showConfetti && (
        <Box
          sx={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            pointerEvents: 'none',
            zIndex: 9999,
            overflow: 'hidden',
          }}
        >
          {[...Array(50)].map((_, i) => (
            <Box
              key={i}
              sx={{
                position: 'absolute',
                width: 10,
                height: 10,
                backgroundColor: ['#ff6b6b', '#4ecdc4', '#ffe66d', '#95e1d3', '#f38181'][i % 5],
                left: `${Math.random() * 100}%`,
                top: '-10px',
                animation: `confettiFall ${2 + Math.random() * 2}s linear forwards`,
                animationDelay: `${Math.random() * 0.5}s`,
                '@keyframes confettiFall': {
                  to: {
                    transform: `translateY(100vh) rotate(${360 * (Math.random() > 0.5 ? 1 : -1)}deg)`,
                    opacity: 0,
                  },
                },
              }}
            />
          ))}
        </Box>
      )}

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        {/* ウェルカムメッセージ */}
        <Fade in={showWelcome} timeout={1000}>
          <Card
            elevation={0}
            sx={{
              mb: 3,
              background: '#2196F3',
              color: 'white',
              position: 'relative',
              overflow: 'hidden',
              border: '1px solid #1976D2',
              borderRadius: 0,
            }}
          >
            <CardContent sx={{ p: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>
                    {getGreeting()}
                  </Typography>
                  <Typography variant="h6" sx={{ mb: 1 }}>
                    {motivationalMessage}
                  </Typography>
                  <Typography variant="body1" sx={{ opacity: 0.9 }}>
                    今日も1日お疲れ様です！一緒に頑張りましょう！
                  </Typography>
                </Box>
                <Box sx={{ fontSize: 80, opacity: 0.3 }}>
                  🍔
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Fade>

        {/* 今日の売上目標 */}
        <Grow in={true} timeout={1500}>
          <Card elevation={0} sx={{ mb: 3, borderRadius: 0, border: '1px solid #e0e0e0' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant="h6" gutterBottom>
                  今日の売上目標
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  {badges.map((badge, index) => (
                    <Chip
                      key={index}
                      icon={badge.icon}
                      label={badge.name}
                      color="primary"
                      sx={{
                        backgroundColor: badge.color,
                        color: 'white',
                        fontWeight: 'bold',
                      }}
                    />
                  ))}
                </Box>
              </Box>
              <Box sx={{ mb: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2" color="text.secondary">
                    現在の売上: ¥{todaySales.current.toLocaleString()}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      fontWeight: 'bold',
                      color: isOverTarget ? 'success.main' : 'text.primary',
                    }}
                  >
                    目標: ¥{todaySales.target.toLocaleString()} ({achievementRate.toFixed(1)}%)
                  </Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={Math.min(achievementRate, 100)}
                  sx={{
                    height: 20,
                    borderRadius: 0,
                    backgroundColor: '#e0e0e0',
                    '& .MuiLinearProgress-bar': {
                      backgroundColor: isOverTarget ? '#4caf50' : '#1976d2',
                      borderRadius: 0,
                    },
                  }}
                />
              </Box>
              {isOverTarget && (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'success.main' }}>
                  <LocalFireDepartmentIcon />
                  <Typography variant="body2" fontWeight="bold">
                    目標達成おめでとうございます！🎉
                  </Typography>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grow>

        {/* 今日のおすすめメニュー */}
        <Zoom in={true} timeout={2000}>
          <Card elevation={0} sx={{ mb: 4, borderRadius: 0, border: '1px solid #e0e0e0' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <StarIcon color="warning" />
                今日の人気メニュー
              </Typography>
              <Grid container spacing={2} sx={{ mt: 1 }}>
                {recommendedMenus.map((menu, index) => (
                  <Grid item xs={12} sm={4} key={index}>
                    <Box
                      sx={{
                        p: 2,
                        backgroundColor: '#f5f5f5',
                        borderRadius: 2,
                        textAlign: 'center',
                      }}
                    >
                      <Typography variant="h4" sx={{ mb: 1 }}>
                        {menu.icon}
                      </Typography>
                      <Typography variant="body1" fontWeight="bold">
                        {menu.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        本日 {menu.sales}個販売
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Zoom>

        <Typography variant="h4" component="h1" gutterBottom sx={{ mb: 4 }}>
          メニュー
        </Typography>

        <Grid container spacing={3}>
          {menuItems.map((item, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Grow in={true} timeout={1000 + index * 200}>
                <Card
                  elevation={0}
                  sx={{
                    height: '100%',
                    borderRadius: 0,
                    border: '1px solid #e0e0e0',
                    transition: 'all 0.2s',
                    '&:hover': {
                      border: '2px solid #2196F3',
                      transform: 'translateY(-2px)',
                    },
                  }}
                >
                <CardActionArea
                  onClick={() => navigate(item.path)}
                  sx={{ height: '100%', p: 2 }}
                >
                  <CardContent
                    sx={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      minHeight: 200,
                    }}
                  >
                    <Box
                      sx={{
                        color: item.color,
                        mb: 2,
                      }}
                    >
                      {item.icon}
                    </Box>
                    <Typography variant="h6" component="h2" align="center">
                      {item.title}
                    </Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
              </Grow>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default MenuPage;

