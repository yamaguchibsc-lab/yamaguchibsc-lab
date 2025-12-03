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
  List,
  ListItem,
  ListItemText,
  Divider,
} from '@mui/material';
import {
  ExpandMore as ExpandMoreIcon,
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Visibility as VisibilityIcon,
  Search as SearchIcon,
  ArrowBack as ArrowBackIcon,
  AccessTime as AccessTimeIcon,
  People as PeopleIcon,
} from '@mui/icons-material';

// モックデータ（ハンバーガーショップ向け）
const createRecipeData = () => {
  const recipeNames = [
    'チーズバーガー', 'ダブルバーガー', 'ベーコンバーガー', 'チキンバーガー', 'フィッシュバーガー',
    'ベジタブルバーガー', 'アボカドバーガー', 'BBQバーガー', 'テリヤキバーガー', 'ハワイアンバーガー',
  ];
  const categories = ['クラシック', 'スペシャル', 'チキン', 'フィッシュ', 'ベジタブル', 'その他'];
  const ingredients = ['バンズ', 'パティ', 'チーズ', 'レタス', 'トマト', 'オニオン', 'ピクルス', 'マヨネーズ', 'ケチャップ'];

  const data = recipeNames.map((name, index) => {
    const recipeIngredients = [];
    const ingredientCount = Math.floor(Math.random() * 5) + 3;
    for (let i = 0; i < ingredientCount; i++) {
      recipeIngredients.push({
        name: ingredients[Math.floor(Math.random() * ingredients.length)],
        amount: `${Math.floor(Math.random() * 500) + 50}g`,
      });
    }

    return {
      id: index + 1,
      name,
      category: categories[index % categories.length],
      cookingTime: Math.floor(Math.random() * 60) + 10,
      servings: Math.floor(Math.random() * 4) + 1,
      difficulty: ['簡単', '普通', '難しい'][Math.floor(Math.random() * 3)],
      ingredients: recipeIngredients,
      steps: [
        'バンズを温めます',
        'パティを焼きます',
        '野菜をカットします',
        'バンズに具材を挟んで完成です',
      ],
      description: `${name}のレシピです。ジューシーで美味しい${name}を作るコツを紹介します。`,
    };
  });

  return data;
};

const RecipesPage = () => {
  const navigate = useNavigate();
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'table'
  const [data] = useState(createRecipeData());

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

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case '簡単':
        return 'success';
      case '普通':
        return 'warning';
      case '難しい':
        return 'error';
      default:
        return 'default';
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f5f5f5', pb: 8 }}>
      <Container maxWidth="lg" sx={{ pt: 4, pb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
          <Typography variant="h4" component="h1">
            レシピ管理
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
                <option value="クラシック">クラシック</option>
                <option value="スペシャル">スペシャル</option>
                <option value="チキン">チキン</option>
                <option value="フィッシュ">フィッシュ</option>
                <option value="ベジタブル">ベジタブル</option>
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
            {paginatedData.map((recipe) => (
              <Grid item xs={12} sm={6} md={4} key={recipe.id}>
                <Card elevation={0} sx={{ height: '100%', display: 'flex', flexDirection: 'column', borderRadius: 0, border: '1px solid #e0e0e0' }}>
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="h6" component="h2">
                        {recipe.name}
                      </Typography>
                      <Chip
                        label={recipe.category}
                        size="small"
                        color="primary"
                        variant="outlined"
                      />
                    </Box>
                    <Typography variant="body2" color="text.secondary" paragraph>
                      {recipe.description}
                    </Typography>
                    <Divider sx={{ my: 2 }} />
                    <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <AccessTimeIcon fontSize="small" color="action" />
                        <Typography variant="body2">{recipe.cookingTime}分</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <PeopleIcon fontSize="small" color="action" />
                        <Typography variant="body2">{recipe.servings}人分</Typography>
                      </Box>
                    </Box>
                    <Chip
                      label={recipe.difficulty}
                      color={getDifficultyColor(recipe.difficulty)}
                      size="small"
                      sx={{ mb: 2 }}
                    />
                    <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                      主な材料:
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                      {recipe.ingredients.slice(0, 3).map((ing, idx) => (
                        <Chip
                          key={idx}
                          label={ing.name}
                          size="small"
                          variant="outlined"
                        />
                      ))}
                      {recipe.ingredients.length > 3 && (
                        <Chip label={`+${recipe.ingredients.length - 3}`} size="small" variant="outlined" />
                      )}
                    </Box>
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
                    レシピ名
                  </TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                    カテゴリ
                  </TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                    調理時間
                  </TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                    人数
                  </TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                    難易度
                  </TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                    材料数
                  </TableCell>
                  <TableCell sx={{ color: 'white', fontWeight: 'bold' }}>
                    操作
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {paginatedData.map((recipe) => (
                  <TableRow
                    key={recipe.id}
                    sx={{
                      '&:nth-of-type(odd)': {
                        backgroundColor: '#f5f5f5',
                      },
                      '&:hover': {
                        backgroundColor: '#e3f2fd',
                      },
                    }}
                  >
                    <TableCell>{recipe.id}</TableCell>
                    <TableCell>
                      <Typography variant="body1" fontWeight="bold">
                        {recipe.name}
                      </Typography>
                    </TableCell>
                    <TableCell>{recipe.category}</TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <AccessTimeIcon fontSize="small" />
                        {recipe.cookingTime}分
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <PeopleIcon fontSize="small" />
                        {recipe.servings}人分
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={recipe.difficulty}
                        color={getDifficultyColor(recipe.difficulty)}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>{recipe.ingredients.length}種類</TableCell>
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
          onClick={() => alert('新規レシピ登録機能は実装されていません')}
        >
          <AddIcon />
        </Fab>
      </Container>
    </Box>
  );
};

export default RecipesPage;

