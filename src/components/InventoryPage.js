import React, { useState } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  Grid,
  Card,
  CardContent,
  LinearProgress,
  Chip,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  TextField,
} from '@mui/material';
import {
  ExpandMore as ExpandMoreIcon,
  Warning as WarningIcon,
  CheckCircle as CheckCircleIcon,
  Error as ErrorIcon,
  ArrowBack as ArrowBackIcon,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

// モックデータ（ハンバーガーショップ向け）
const createInventoryData = () => {
  const categories = ['パン類', '肉類', '野菜', '調味料', '飲み物', 'サイドメニュー', 'デザート'];
  const data = [];
  
  categories.forEach((category, index) => {
    const totalItems = Math.floor(Math.random() * 20) + 10;
    const lowStockItems = Math.floor(Math.random() * 5);
    const outOfStockItems = Math.floor(Math.random() * 3);
    const inStockItems = totalItems - lowStockItems - outOfStockItems;
    
    data.push({
      category,
      totalItems,
      inStockItems,
      lowStockItems,
      outOfStockItems,
      stockRate: (inStockItems / totalItems) * 100,
      urgentItems: [
        ...Array(lowStockItems).fill(null).map((_, i) => `食材${index * 10 + i + 1}`),
        ...Array(outOfStockItems).fill(null).map((_, i) => `食材${index * 10 + lowStockItems + i + 1}`),
      ],
    });
  });
  
  return data;
};

const InventoryPage = () => {
  const navigate = useNavigate();
  const [inventoryData] = useState(createInventoryData());
  const [searchTerm, setSearchTerm] = useState('');

  const filteredData = inventoryData.filter((item) =>
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalStats = inventoryData.reduce(
    (acc, item) => ({
      total: acc.total + item.totalItems,
      inStock: acc.inStock + item.inStockItems,
      lowStock: acc.lowStock + item.lowStockItems,
      outOfStock: acc.outOfStock + item.outOfStockItems,
    }),
    { total: 0, inStock: 0, lowStock: 0, outOfStock: 0 }
  );

  const overallStockRate = (totalStats.inStock / totalStats.total) * 100;

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f5f5f5', pb: 4 }}>
      <Container maxWidth="lg" sx={{ pt: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
          <Typography variant="h4" component="h1">
            在庫管理
          </Typography>
          <Button
            variant="outlined"
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate('/menu')}
          >
            メニューに戻る
          </Button>
        </Box>

        {/* 全体統計 */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} md={3}>
            <Card elevation={0} sx={{ borderRadius: 0, border: '1px solid #e0e0e0' }}>
              <CardContent>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  総食材数
                </Typography>
                <Typography variant="h4">{totalStats.total}</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={3}>
            <Card elevation={0} sx={{ borderRadius: 0, border: '1px solid #e0e0e0' }}>
              <CardContent>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  在庫あり
                </Typography>
                <Typography variant="h4" color="success.main">
                  {totalStats.inStock}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={3}>
            <Card elevation={0} sx={{ borderRadius: 0, border: '1px solid #e0e0e0' }}>
              <CardContent>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  在庫少
                </Typography>
                <Typography variant="h4" color="warning.main">
                  {totalStats.lowStock}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} md={3}>
            <Card elevation={0} sx={{ borderRadius: 0, border: '1px solid #e0e0e0' }}>
              <CardContent>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  在庫切れ
                </Typography>
                <Typography variant="h4" color="error.main">
                  {totalStats.outOfStock}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* 全体在庫率 */}
        <Card elevation={0} sx={{ mb: 4, borderRadius: 0, border: '1px solid #e0e0e0' }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              全体在庫率
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <LinearProgress
                variant="determinate"
                value={overallStockRate}
                sx={{ flexGrow: 1, height: 10, borderRadius: 5 }}
                color={overallStockRate > 80 ? 'success' : overallStockRate > 50 ? 'warning' : 'error'}
              />
              <Typography variant="h6" sx={{ minWidth: 60, textAlign: 'right' }}>
                {overallStockRate.toFixed(1)}%
              </Typography>
            </Box>
          </CardContent>
        </Card>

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
              label="カテゴリで検索"
              variant="outlined"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              sx={{ maxWidth: 400 }}
            />
          </AccordionDetails>
        </Accordion>

        {/* カテゴリ別在庫状況 */}
        <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #e0e0e0', borderRadius: 0 }}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: 'primary.main' }}>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                  カテゴリ
                </TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                  総数
                </TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                  在庫あり
                </TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                  在庫少
                </TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                  在庫切れ
                </TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                  在庫率
                </TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                  状態
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredData.map((item, index) => (
                <TableRow
                  key={index}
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
                      {item.category}
                    </Typography>
                  </TableCell>
                  <TableCell>{item.totalItems}</TableCell>
                  <TableCell>
                    <Chip
                      label={item.inStockItems}
                      color="success"
                      size="small"
                      icon={<CheckCircleIcon />}
                    />
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={item.lowStockItems}
                      color="warning"
                      size="small"
                      icon={<WarningIcon />}
                    />
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={item.outOfStockItems}
                      color="error"
                      size="small"
                      icon={<ErrorIcon />}
                    />
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <LinearProgress
                        variant="determinate"
                        value={item.stockRate}
                        sx={{ flexGrow: 1, height: 8, borderRadius: 0 }}
                        color={item.stockRate > 80 ? 'success' : item.stockRate > 50 ? 'warning' : 'error'}
                      />
                      <Typography variant="body2" sx={{ minWidth: 45 }}>
                        {item.stockRate.toFixed(0)}%
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    {item.lowStockItems > 0 || item.outOfStockItems > 0 ? (
                      <Chip
                        label="要対応"
                        color="error"
                        size="small"
                      />
                    ) : (
                      <Chip
                        label="正常"
                        color="success"
                        size="small"
                      />
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        {/* 緊急対応が必要な食材 */}
        {inventoryData.some((item) => item.urgentItems.length > 0) && (
          <Card elevation={0} sx={{ mt: 3, borderRadius: 0, border: '1px solid #e0e0e0' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom color="error">
                緊急対応が必要な食材
              </Typography>
              <Grid container spacing={2} sx={{ mt: 1 }}>
                {inventoryData
                  .filter((item) => item.urgentItems.length > 0)
                  .map((item, index) => (
                    <Grid item xs={12} sm={6} md={4} key={index}>
                      <Box sx={{ p: 2, backgroundColor: '#fff3e0', borderRadius: 1 }}>
                        <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                          {item.category}
                        </Typography>
                        {item.urgentItems.map((ingredient, i) => (
                          <Chip
                            key={i}
                            label={ingredient}
                            color="error"
                            size="small"
                            sx={{ mr: 0.5, mb: 0.5 }}
                          />
                        ))}
                      </Box>
                    </Grid>
                  ))}
              </Grid>
            </CardContent>
          </Card>
        )}
      </Container>
    </Box>
  );
};

export default InventoryPage;

