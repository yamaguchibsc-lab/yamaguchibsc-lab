import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Box,
  Container,
  Paper,
  Typography,
  Breadcrumbs,
  Link,
  Card,
  CardContent,
  Tabs,
  Tab,
  Button,
  Grid,
  Divider,
  Chip,
} from '@mui/material';
import {
  Home as HomeIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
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

const getMockDetailData = (id) => {
  const ingredient = ingredients[(id - 1) % ingredients.length];
  const category = categories[(id - 1) % categories.length];
  const stock = Math.floor(Math.random() * 100) + 1;
  const unit = ['kg', 'g', 'L', 'ml', '個', 'パック'][(id - 1) % 6];
  const daysUntilExpiry = Math.floor(Math.random() * 30) + 1;
  const expiryDate = new Date();
  expiryDate.setDate(expiryDate.getDate() + daysUntilExpiry);
  const purchaseDate = new Date();
  purchaseDate.setDate(purchaseDate.getDate() - Math.floor(Math.random() * 10));
  
  return {
    id: id,
    name: ingredient,
    code: `ING${String(id).padStart(4, '0')}`,
    category: category,
    stock: stock,
    unit: unit,
    expiryDate: expiryDate.toISOString().split('T')[0],
    purchaseDate: purchaseDate.toISOString().split('T')[0],
    status: stock < 10 ? '在庫少' : stock < 30 ? '通常' : '在庫多',
    supplier: `仕入先 ${String.fromCharCode(65 + (id % 26))}`,
    price: Math.floor(Math.random() * 5000) + 100,
    location: `冷蔵庫 ${Math.floor((id - 1) / 10) + 1}`,
    notes: `${ingredient}の管理メモ`,
  };
};

const DetailPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [tabValue, setTabValue] = useState(0);
  const detailData = getMockDetailData(parseInt(id));

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f5f5f5', pb: 4 }}>
      <Container maxWidth="lg" sx={{ pt: 4 }}>
        {/* パンくずリスト */}
        <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 3 }}>
          <Link
            color="inherit"
            href="#"
            onClick={(e) => {
              e.preventDefault();
              navigate('/menu');
            }}
            sx={{
              display: 'flex',
              alignItems: 'center',
              textDecoration: 'none',
              '&:hover': { textDecoration: 'underline' },
            }}
          >
            <HomeIcon sx={{ mr: 0.5 }} fontSize="inherit" />
            メニュー
          </Link>
          <Link
            color="inherit"
            href="#"
            onClick={(e) => {
              e.preventDefault();
              navigate('/ingredients');
            }}
            sx={{
              textDecoration: 'none',
              '&:hover': { textDecoration: 'underline' },
            }}
          >
            食材管理
          </Link>
          <Typography color="text.primary">詳細情報</Typography>
        </Breadcrumbs>

        {/* ヘッダー */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
          <Typography variant="h4" component="h1">
            詳細情報
          </Typography>
          <Button
            variant="outlined"
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate('/ingredients')}
          >
            食材管理に戻る
          </Button>
        </Box>

        {/* 基本情報セクション */}
        <Card elevation={0} sx={{ mb: 3, borderRadius: 0, border: '1px solid #e0e0e0' }}>
          <CardContent>
            <Typography variant="h6" gutterBottom sx={{ mb: 2 }}>
              基本情報
            </Typography>
            <Divider sx={{ mb: 3 }} />
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6} md={4}>
                <Typography variant="body2" color="text.secondary">
                  食材コード
                </Typography>
                <Typography variant="body1" sx={{ mb: 2 }}>
                  {detailData.code}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Typography variant="body2" color="text.secondary">
                  食材名
                </Typography>
                <Typography variant="body1" sx={{ mb: 2 }}>
                  {detailData.name}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Typography variant="body2" color="text.secondary">
                  在庫状況
                </Typography>
                <Chip
                  label={detailData.status}
                  color={
                    detailData.status === '在庫少'
                      ? 'error'
                      : detailData.status === '通常'
                      ? 'warning'
                      : 'success'
                  }
                  sx={{ mb: 2 }}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Typography variant="body2" color="text.secondary">
                  カテゴリ
                </Typography>
                <Typography variant="body1" sx={{ mb: 2 }}>
                  {detailData.category}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Typography variant="body2" color="text.secondary">
                  在庫数
                </Typography>
                <Typography variant="body1" sx={{ mb: 2 }}>
                  {detailData.stock} {detailData.unit}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Typography variant="body2" color="text.secondary">
                  賞味期限
                </Typography>
                <Typography variant="body1" sx={{ mb: 2 }}>
                  {detailData.expiryDate}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Typography variant="body2" color="text.secondary">
                  仕入日
                </Typography>
                <Typography variant="body1" sx={{ mb: 2 }}>
                  {detailData.purchaseDate}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Typography variant="body2" color="text.secondary">
                  仕入先
                </Typography>
                <Typography variant="body1" sx={{ mb: 2 }}>
                  {detailData.supplier}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Typography variant="body2" color="text.secondary">
                  単価
                </Typography>
                <Typography variant="body1" sx={{ mb: 2 }}>
                  ¥{detailData.price.toLocaleString()}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <Typography variant="body2" color="text.secondary">
                  保管場所
                </Typography>
                <Typography variant="body1" sx={{ mb: 2 }}>
                  {detailData.location}
                </Typography>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="body2" color="text.secondary">
                  備考
                </Typography>
                <Typography variant="body1" sx={{ mb: 2 }}>
                  {detailData.notes}
                </Typography>
              </Grid>
            </Grid>
          </CardContent>
        </Card>

        {/* タブ切り替え */}
        <Paper elevation={0} sx={{ borderRadius: 0, border: '1px solid #e0e0e0' }}>
          <Tabs
            value={tabValue}
            onChange={handleTabChange}
            aria-label="詳細情報タブ"
            sx={{ borderBottom: 1, borderColor: 'divider' }}
          >
            <Tab label="履歴" />
            <Tab label="関連情報" />
          </Tabs>

          <Box sx={{ p: 3 }}>
            {tabValue === 0 && (
              <Box>
                <Typography variant="h6" gutterBottom>
                  入出庫履歴
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                  入出庫履歴が表示されます
                </Typography>
                <Box sx={{ mt: 2 }}>
                  {[
                    { date: '2024-01-15', action: '入庫', detail: '50kg 入庫しました', user: '管理者A' },
                    { date: '2024-01-10', action: '出庫', detail: '20kg 出庫しました', user: '調理師B' },
                    { date: '2024-01-05', action: '入庫', detail: '30kg 入庫しました', user: '管理者A' },
                    { date: '2023-12-28', action: '出庫', detail: '15kg 出庫しました', user: '調理師C' },
                  ].map((item, index) => (
                    <Box
                      key={index}
                      sx={{
                        p: 2,
                        mb: 1,
                        backgroundColor: '#f5f5f5',
                        borderRadius: 1,
                      }}
                    >
                      <Typography variant="body2" color="text.secondary">
                        {item.date}
                      </Typography>
                      <Typography variant="body1" fontWeight="bold">
                        {item.action}
                      </Typography>
                      <Typography variant="body2">{item.detail}</Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                        担当: {item.user}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
            )}

            {tabValue === 1 && (
              <Box>
                <Typography variant="h6" gutterBottom>
                  関連情報
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                  関連する情報が表示されます
                </Typography>
                <Grid container spacing={2} sx={{ mt: 2 }}>
                  <Grid item xs={12} sm={6}>
                    <Card variant="outlined">
                      <CardContent>
                        <Typography variant="subtitle2" color="text.secondary">
                          使用メニュー
                        </Typography>
                        <Typography variant="body1" sx={{ mt: 1 }}>
                          {detailData.name.includes('バンズ') ? 'チーズバーガー、ダブルバーガー' :
                           detailData.name.includes('パティ') ? '各種バーガー' :
                           detailData.name.includes('チーズ') ? 'チーズバーガー、ベーコンバーガー' :
                           '各種バーガー'}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Card variant="outlined">
                      <CardContent>
                        <Typography variant="subtitle2" color="text.secondary">
                          代替食材
                        </Typography>
                        <Typography variant="body1" sx={{ mt: 1 }}>
                          {detailData.name.includes('バンズ') ? '全粒粉バンズ、ブリオッシュバンズ' : 
                           detailData.name.includes('パティ') ? '他の種類のパティ' :
                           detailData.name.includes('チーズ') ? '他の種類のチーズ' :
                           'なし'}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Card variant="outlined">
                      <CardContent>
                        <Typography variant="subtitle2" color="text.secondary">
                          保管温度
                        </Typography>
                        <Typography variant="body1" sx={{ mt: 1 }}>
                          {detailData.category === '肉類' || detailData.category === 'デザート'
                            ? '冷凍（-18℃以下）' 
                            : detailData.category === '野菜' || detailData.category === '飲み物'
                            ? '冷蔵（2-5℃）'
                            : detailData.category === 'パン類'
                            ? '常温または冷凍'
                            : '常温'}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Card variant="outlined">
                      <CardContent>
                        <Typography variant="subtitle2" color="text.secondary">
                          アレルギー情報
                        </Typography>
                        <Typography variant="body1" sx={{ mt: 1 }}>
                          {detailData.name.includes('バンズ') || detailData.name.includes('小麦粉')
                            ? '小麦アレルギー注意'
                            : detailData.name.includes('チーズ') || detailData.name.includes('マヨネーズ')
                            ? '乳・卵アレルギー注意'
                            : detailData.name.includes('パティ') && detailData.name.includes('チキン')
                            ? '鶏肉アレルギー注意'
                            : '特になし'}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                </Grid>
              </Box>
            )}
          </Box>
        </Paper>

        {/* 編集・削除ボタン */}
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', mt: 3 }}>
          <Button
            variant="contained"
            color="primary"
            startIcon={<EditIcon />}
            onClick={() => alert('編集機能は実装されていません')}
          >
            編集
          </Button>
          <Button
            variant="contained"
            color="error"
            startIcon={<DeleteIcon />}
            onClick={() => {
              if (window.confirm('本当に削除しますか？')) {
                alert('削除機能は実装されていません');
              }
            }}
          >
            削除
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default DetailPage;

