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
  CardMedia,
  CardActions,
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
  Fab,
  InputAdornment,
} from '@mui/material';
import {
  ExpandMore as ExpandMoreIcon,
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Visibility as VisibilityIcon,
  Search as SearchIcon,
  ArrowBack as ArrowBackIcon,
  Star as StarIcon,
} from '@mui/icons-material';

// モックデータ（ハンバーガーショップ向け）
const createMenuData = () => {
  const menuNames = [
    'チーズバーガー', 'ダブルバーガー', 'ベーコンバーガー', 'チキンバーガー', 'フィッシュバーガー',
    'ベジタブルバーガー', 'アボカドバーガー', 'BBQバーガー', 'テリヤキバーガー', 'ハワイアンバーガー',
    'フライドポテト', 'オニオンリング', 'チキンナゲット', 'シェイク', 'アイスクリーム',
  ];
  const categories = ['バーガー', 'サイドメニュー', 'ドリンク', 'デザート', 'セットメニュー', 'その他'];
  const data = [];

  menuNames.forEach((name, index) => {
    const categoryIndex = index < 10 ? 0 : index < 14 ? 1 : index < 15 ? 2 : 3;
    data.push({
      id: index + 1,
      name,
      category: categories[categoryIndex],
      price: index < 10 ? Math.floor(Math.random() * 500) + 500 : index < 14 ? Math.floor(Math.random() * 300) + 200 : Math.floor(Math.random() * 400) + 300,
      status: index % 4 === 0 ? '販売中' : index % 4 === 1 ? '準備中' : index % 4 === 2 ? '休止中' : '販売中',
      popularity: Math.floor(Math.random() * 100),
      description: `${name}の説明文です。ジューシーで美味しい${name}です。`,
      ingredients: [
        'バンズ', 'パティ', 'レタス', 'トマト',
      ],
    });
  });

  return data;
};

const MenusPage = () => {
  const navigate = useNavigate();
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'table'
  const [data] = useState(createMenuData());

  const filteredData = data.filter(
    (row) =>
      row.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const paginatedData = filteredData.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f5f5f5', pb: 8 }}>
      <Container maxWidth="lg" sx={{ pt: 4, pb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
          <Typography variant="h4" component="h1">
            メニュー管理
          </Typography>
          <Button
            variant="outlined"
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate('/menu')}
          >
            メニューに戻る
          </Button>
        </Box>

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
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <TextField
                label="検索"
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
                sx={{ flexGrow: 1, minWidth: 200 }}
              />
              <TextField
                label="カテゴリ"
                variant="outlined"
                select
                SelectProps={{ native: true }}
                sx={{ minWidth: 150 }}
              >
                <option value="">すべて</option>
                <option value="バーガー">バーガー</option>
                <option value="サイドメニュー">サイドメニュー</option>
                <option value="ドリンク">ドリンク</option>
                <option value="デザート">デザート</option>
                <option value="セットメニュー">セットメニュー</option>
                <option value="その他">その他</option>
              </TextField>
              <Button
                variant={viewMode === 'grid' ? 'contained' : 'outlined'}
                onClick={() => setViewMode('grid')}
              >
                グリッド表示
              </Button>
              <Button
                variant={viewMode === 'table' ? 'contained' : 'outlined'}
                onClick={() => setViewMode('table')}
              >
                テーブル表示
              </Button>
            </Box>
          </AccordionDetails>
        </Accordion>

        {/* グリッド表示 */}
        {viewMode === 'grid' && (
          <Grid container spacing={3} sx={{ mb: 4 }}>
            {paginatedData.map((menu) => (
              <Grid item xs={12} sm={6} md={4} key={menu.id}>
                <Card elevation={0} sx={{ height: '100%', display: 'flex', flexDirection: 'column', borderRadius: 0, border: '1px solid #e0e0e0' }}>
                  <CardMedia
                    component="div"
                    sx={{
                      height: 200,
                      backgroundColor: 'primary.light',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontSize: '3rem',
                    }}
                  >
                    🍽️
                  </CardMedia>
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="h6" component="h2">
                        {menu.name}
                      </Typography>
                      <Chip
                        label={menu.status}
                        color={menu.status === '販売中' ? 'success' : menu.status === '準備中' ? 'warning' : 'default'}
                        size="small"
                      />
                    </Box>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      {menu.category}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
                      <StarIcon sx={{ color: 'warning.main', fontSize: 20 }} />
                      <Typography variant="body2">{menu.popularity}%</Typography>
                    </Box>
                    <Typography variant="h6" color="primary" sx={{ mt: 2 }}>
                      ¥{menu.price.toLocaleString()}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                      {menu.description}
                    </Typography>
                  </CardContent>
                  <CardActions>
                    <Button size="small" startIcon={<VisibilityIcon />}>
                      詳細
                    </Button>
                    <Button size="small" startIcon={<EditIcon />} color="primary">
                      編集
                    </Button>
                    <Button size="small" startIcon={<DeleteIcon />} color="error">
                      削除
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}

        {/* テーブル表示 */}
        {viewMode === 'table' && (
          <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #e0e0e0', borderRadius: 0 }}>
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: 'primary.main' }}>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                    ID
                  </TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                    メニュー名
                  </TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                    カテゴリ
                  </TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                    価格
                  </TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                    人気度
                  </TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                    ステータス
                  </TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                    操作
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {paginatedData.map((menu) => (
                  <TableRow
                    key={menu.id}
                    sx={{
                      '&:nth-of-type(odd)': {
                        backgroundColor: '#f5f5f5',
                      },
                      '&:hover': {
                        backgroundColor: '#e3f2fd',
                      },
                    }}
                  >
                    <TableCell>{menu.id}</TableCell>
                    <TableCell>
                      <Typography variant="body1" fontWeight="bold">
                        {menu.name}
                      </Typography>
                    </TableCell>
                    <TableCell>{menu.category}</TableCell>
                    <TableCell>¥{menu.price.toLocaleString()}</TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <StarIcon sx={{ color: 'warning.main', fontSize: 16 }} />
                        {menu.popularity}%
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={menu.status}
                        color={menu.status === '販売中' ? 'success' : menu.status === '準備中' ? 'warning' : 'default'}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <Button size="small" variant="outlined" startIcon={<VisibilityIcon />}>
                          詳細
                        </Button>
                        <Button size="small" variant="outlined" color="primary" startIcon={<EditIcon />}>
                          編集
                        </Button>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}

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

        {/* 新規登録FAB */}
        <Fab
          color="primary"
          aria-label="add"
          disableRipple
          sx={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            borderRadius: 0,
            boxShadow: 'none',
            border: '2px solid #2196F3',
            '&:hover': {
              boxShadow: 'none',
            },
          }}
          onClick={() => alert('新規メニュー登録機能は実装されていません')}
        >
          <AddIcon />
        </Fab>
      </Container>
    </Box>
  );
};

export default MenusPage;

