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
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  TextField,
  InputAdornment,
  Tabs,
  Tab,
} from '@mui/material';
import {
  ExpandMore as ExpandMoreIcon,
  Search as SearchIcon,
  ArrowBack as ArrowBackIcon,
  CheckCircle as CheckCircleIcon,
  Schedule as ScheduleIcon,
  Cancel as CancelIcon,
  LocalShipping as LocalShippingIcon,
} from '@mui/icons-material';

// モックデータ（ハンバーガーショップ向け）
const createOrderData = () => {
  const menuNames = ['チーズバーガー', 'ダブルバーガー', 'ベーコンバーガー', 'チキンバーガー', 'フィッシュバーガー', 'フライドポテト', 'シェイク'];
  const statuses = ['受付済み', '調理中', '準備完了', '配達中', '完了', 'キャンセル'];
  const data = [];

  for (let i = 1; i <= 50; i++) {
    const status = statuses[i % statuses.length];
    const menuCount = Math.floor(Math.random() * 3) + 1;
    const menus = [];
    let totalPrice = 0;

    for (let j = 0; j < menuCount; j++) {
      const menuName = menuNames[Math.floor(Math.random() * menuNames.length)];
      const price = menuName.includes('バーガー') ? Math.floor(Math.random() * 500) + 500 : Math.floor(Math.random() * 400) + 200;
      const quantity = Math.floor(Math.random() * 3) + 1;
      menus.push({ name: menuName, price, quantity });
      totalPrice += price * quantity;
    }

    const orderDate = new Date();
    orderDate.setHours(orderDate.getHours() - Math.floor(Math.random() * 48));

    data.push({
      id: i,
      orderNumber: `ORD${String(i).padStart(5, '0')}`,
      customerName: `顧客 ${i}`,
      menus,
      totalPrice,
      status,
      orderDate: orderDate.toISOString(),
      deliveryAddress: `東京都渋谷区${i}丁目${i}番地`,
      phone: `090-${String(i).padStart(4, '0')}-${String(i).padStart(4, '0')}`,
    });
  }

  return data.sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate));
};

const OrdersPage = () => {
  const navigate = useNavigate();
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');
  const [tabValue, setTabValue] = useState(0);
  const [data] = useState(createOrderData());

  const statusFilter = tabValue === 0 ? '' : ['受付済み', '調理中', '準備完了', '配達中', '完了', 'キャンセル'][tabValue - 1];

  const filteredData = data.filter((row) => {
    const matchesSearch =
      row.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.customerName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !statusFilter || row.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
    setPage(0);
  };

  const paginatedData = filteredData.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const getStatusColor = (status) => {
    switch (status) {
      case '受付済み':
        return 'info';
      case '調理中':
        return 'warning';
      case '準備完了':
        return 'primary';
      case '配達中':
        return 'secondary';
      case '完了':
        return 'success';
      case 'キャンセル':
        return 'error';
      default:
        return 'default';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case '完了':
        return <CheckCircleIcon />;
      case '調理中':
      case '準備完了':
        return <ScheduleIcon />;
      case 'キャンセル':
        return <CancelIcon />;
      case '配達中':
        return <LocalShippingIcon />;
      default:
        return null;
    }
  };

  const statusCounts = data.reduce((acc, order) => {
    acc[order.status] = (acc[order.status] || 0) + 1;
    return acc;
  }, {});

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f5f5f5', pb: 4 }}>
      <Container maxWidth="lg" sx={{ pt: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
          <Typography variant="h4" component="h1">
            注文管理
          </Typography>
          <Button
            variant="outlined"
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate('/menu')}
          >
            メニューに戻る
          </Button>
        </Box>

        {/* 統計カード */}
        <Grid container spacing={2} sx={{ mb: 3 }}>
          <Grid item xs={6} sm={4} md={2}>
            <Card elevation={0} sx={{ borderRadius: 0, border: '1px solid #e0e0e0' }}>
              <CardContent sx={{ textAlign: 'center', py: 2 }}>
                <Typography variant="h4">{statusCounts['受付済み'] || 0}</Typography>
                <Typography variant="body2" color="text.secondary">
                  受付済み
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6} sm={4} md={2}>
            <Card elevation={0} sx={{ borderRadius: 0, border: '1px solid #e0e0e0' }}>
              <CardContent sx={{ textAlign: 'center', py: 2 }}>
                <Typography variant="h4" color="warning.main">
                  {statusCounts['調理中'] || 0}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  調理中
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6} sm={4} md={2}>
            <Card elevation={0} sx={{ borderRadius: 0, border: '1px solid #e0e0e0' }}>
              <CardContent sx={{ textAlign: 'center', py: 2 }}>
                <Typography variant="h4" color="primary.main">
                  {statusCounts['準備完了'] || 0}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  準備完了
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6} sm={4} md={2}>
            <Card elevation={0} sx={{ borderRadius: 0, border: '1px solid #e0e0e0' }}>
              <CardContent sx={{ textAlign: 'center', py: 2 }}>
                <Typography variant="h4" color="secondary.main">
                  {statusCounts['配達中'] || 0}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  配達中
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6} sm={4} md={2}>
            <Card elevation={0} sx={{ borderRadius: 0, border: '1px solid #e0e0e0' }}>
              <CardContent sx={{ textAlign: 'center', py: 2 }}>
                <Typography variant="h4" color="success.main">
                  {statusCounts['完了'] || 0}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  完了
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={6} sm={4} md={2}>
            <Card elevation={0} sx={{ borderRadius: 0, border: '1px solid #e0e0e0' }}>
              <CardContent sx={{ textAlign: 'center', py: 2 }}>
                <Typography variant="h4" color="error.main">
                  {statusCounts['キャンセル'] || 0}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  キャンセル
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* タブ */}
        <Paper sx={{ mb: 3 }}>
          <Tabs
            value={tabValue}
            onChange={handleTabChange}
            variant="scrollable"
            scrollButtons="auto"
          >
            <Tab label="すべて" />
            <Tab label="受付済み" />
            <Tab label="調理中" />
            <Tab label="準備完了" />
            <Tab label="配達中" />
            <Tab label="完了" />
            <Tab label="キャンセル" />
          </Tabs>
        </Paper>

        {/* 検索条件 */}
        <Accordion sx={{ mb: 3 }}>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="search-content"
            id="search-header"
          >
            <Typography>検索条件</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <TextField
              fullWidth
              label="注文番号・顧客名で検索"
              variant="outlined"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
              sx={{ maxWidth: 400 }}
            />
          </AccordionDetails>
        </Accordion>

        {/* 注文テーブル */}
        <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #e0e0e0', borderRadius: 0 }}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: 'primary.main' }}>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                  注文番号
                </TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                  顧客名
                </TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                  メニュー
                </TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                  合計金額
                </TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                  ステータス
                </TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                  注文日時
                </TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                  操作
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedData.map((order) => (
                <TableRow
                  key={order.id}
                  sx={{
                    '&:nth-of-type(odd)': {
                      backgroundColor: '#f5f5f5',
                    },
                    '&:hover': {
                      backgroundColor: '#e3f2fd',
                    },
                  }}
                >
                  <TableCell>
                    <Typography variant="body1" fontWeight="bold">
                      {order.orderNumber}
                    </Typography>
                  </TableCell>
                  <TableCell>{order.customerName}</TableCell>
                  <TableCell>
                    {order.menus.map((menu, idx) => (
                      <Typography key={idx} variant="body2">
                        {menu.name} × {menu.quantity}
                      </Typography>
                    ))}
                  </TableCell>
                  <TableCell>
                    <Typography variant="body1" fontWeight="bold">
                      ¥{order.totalPrice.toLocaleString()}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={order.status}
                      color={getStatusColor(order.status)}
                      icon={getStatusIcon(order.status)}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    {new Date(order.orderDate).toLocaleString('ja-JP')}
                  </TableCell>
                  <TableCell>
                    <Button
                      size="small"
                      variant="outlined"
                      onClick={() => alert(`注文 ${order.orderNumber} の詳細を表示`)}
                    >
                      詳細
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* ページネーション */}
        <TablePagination
          component="div"
          count={filteredData.length}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          rowsPerPageOptions={[5, 10, 25, 50]}
          labelRowsPerPage="表示件数:"
          labelDisplayedRows={({ from, to, count }) =>
            `${from}-${to} / ${count !== -1 ? count : `全${to}`}件`
          }
        />
      </Container>
    </Box>
  );
};

export default OrdersPage;

