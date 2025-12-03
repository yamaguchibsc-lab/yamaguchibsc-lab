import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  TextField,
  Button,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Fab,
  InputAdornment,
  Chip,
} from '@mui/material';
import {
  ExpandMore as ExpandMoreIcon,
  Add as AddIcon,
  Search as SearchIcon,
  Edit as EditIcon,
  Visibility as VisibilityIcon,
  ArrowBack as ArrowBackIcon,
} from '@mui/icons-material';

// モックデータ（食材 - ハンバーガーショップ向け）
const ingredients = [
  'バンズ', 'パティ（牛肉）', 'パティ（チキン）', 'パティ（ベジ）', 'チーズ', 'レタス', 'トマト', 'オニオン',
  'ピクルス', 'マヨネーズ', 'ケチャップ', 'マスタード', 'バーベキューソース', 'ハニーマスタード', 'タルタルソース',
  'ベーコン', 'ハム', 'エッグ', 'アボカド', 'マッシュルーム', 'ジャガイモ', 'フライドポテト', 'オニオンリング',
  'チキンナゲット', 'サラダ', 'コーラ', 'オレンジジュース', 'コーヒー', '紅茶', 'アイスクリーム', 'シェイク',
  'パン粉', '小麦粉', '油', '塩', 'コショウ', 'ガーリックパウダー', 'オニオンパウダー', 'パプリカ',
  'チリパウダー', 'カレー粉', 'バター', 'マーガリン', 'サラダ油', 'オリーブオイル', '酢', 'レモン汁'
];

const categories = ['パン類', '肉類', '野菜', '調味料', '飲み物', 'サイドメニュー', 'デザート', 'その他'];

const createMockData = () => {
  const data = [];
  for (let i = 1; i <= 50; i++) {
    const ingredient = ingredients[(i - 1) % ingredients.length];
    const category = categories[(i - 1) % categories.length];
    const stock = Math.floor(Math.random() * 100) + 1;
    const unit = ['kg', 'g', 'L', 'ml', '個', 'パック'][(i - 1) % 6];
    const daysUntilExpiry = Math.floor(Math.random() * 30) + 1;
    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + daysUntilExpiry);
    
    data.push({
      id: i,
      name: ingredient,
      code: `ING${String(i).padStart(4, '0')}`,
      category: category,
      stock: stock,
      unit: unit,
      expiryDate: expiryDate.toISOString().split('T')[0],
      status: stock < 10 ? '在庫少' : stock < 30 ? '通常' : '在庫多',
    });
  }
  return data;
};

const ListPage = () => {
  const navigate = useNavigate();
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');
  const [data] = useState(createMockData());

  const filteredData = data.filter(
    (row) =>
      row.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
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
            食材管理
          </Typography>
          <Button
            variant="outlined"
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate('/menu')}
          >
            メニューに戻る
          </Button>
        </Box>

        {/* 検索条件エリア */}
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
                <option value="パン類">パン類</option>
                <option value="肉類">肉類</option>
                <option value="野菜">野菜</option>
                <option value="調味料">調味料</option>
                <option value="飲み物">飲み物</option>
                <option value="サイドメニュー">サイドメニュー</option>
                <option value="デザート">デザート</option>
                <option value="その他">その他</option>
              </TextField>
              <TextField
                label="在庫状況"
                variant="outlined"
                select
                SelectProps={{ native: true }}
                sx={{ minWidth: 150 }}
              >
                <option value="">すべて</option>
                <option value="在庫少">在庫少</option>
                <option value="通常">通常</option>
                <option value="在庫多">在庫多</option>
              </TextField>
              <Button variant="contained" sx={{ minWidth: 100 }}>
                検索
              </Button>
            </Box>
          </AccordionDetails>
        </Accordion>

        {/* データテーブル */}
        <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #e0e0e0', borderRadius: 0 }}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: 'primary.main' }}>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                  ID
                </TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                  食材名
                </TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                  食材コード
                </TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                  カテゴリ
                </TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                  在庫数
                </TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                  単位
                </TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                  賞味期限
                </TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                  在庫状況
                </TableCell>
                <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                  操作
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedData.map((row, index) => (
                <TableRow
                  key={row.id}
                  sx={{
                    '&:nth-of-type(odd)': {
                      backgroundColor: '#f5f5f5',
                    },
                    '&:hover': {
                      backgroundColor: '#e3f2fd',
                      cursor: 'pointer',
                    },
                  }}
                  onClick={() => navigate(`/detail/${row.id}`)}
                >
                  <TableCell>{row.id}</TableCell>
                  <TableCell>{row.name}</TableCell>
                  <TableCell>{row.code}</TableCell>
                  <TableCell>{row.category}</TableCell>
                  <TableCell>{row.stock}</TableCell>
                  <TableCell>{row.unit}</TableCell>
                  <TableCell>{row.expiryDate}</TableCell>
                  <TableCell>
                    <Chip
                      label={row.status}
                      size="small"
                      color={
                        row.status === '在庫少'
                          ? 'error'
                          : row.status === '通常'
                          ? 'warning'
                          : 'success'
                      }
                    />
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', gap: 1 }}>
                      <Button
                        size="small"
                        variant="outlined"
                        startIcon={<VisibilityIcon />}
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/detail/${row.id}`);
                        }}
                      >
                        詳細
                      </Button>
                      <Button
                        size="small"
                        variant="outlined"
                        color="secondary"
                        startIcon={<EditIcon />}
                        onClick={(e) => {
                          e.stopPropagation();
                          alert('編集機能は実装されていません');
                        }}
                      >
                        編集
                      </Button>
                    </Box>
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
          onClick={() => alert('新規登録機能は実装されていません')}
        >
          <AddIcon />
        </Fab>
      </Container>
    </Box>
  );
};

export default ListPage;

