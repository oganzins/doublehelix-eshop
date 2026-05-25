// frontend/src/features/catalogue/CataloguePage.tsx
import { useState } from 'react';
import {
  Container, Typography, Grid2 as Grid, Box,
  Tabs, Tab, CircularProgress, Alert,
} from '@mui/material';
import { useCatalogueQuery } from './useCatalogueQuery';
import { ProductCard } from './ProductCard';
import { ProductCategory } from '../../lib/types';

const CATEGORY_TABS: Array<{ label: string; value: ProductCategory | null }> = [
  { label: 'All', value: null },
  { label: 'Laptops', value: ProductCategory.Laptops },
  { label: 'Phones', value: ProductCategory.Phones },
  { label: 'Tablets', value: ProductCategory.Tablets },
  { label: 'Accessories', value: ProductCategory.Accessories },
];

export default function CataloguePage() {
  const { data: products, isLoading, isError } = useCatalogueQuery();
  const [category, setCategory] = useState<ProductCategory | null>(null);

  const filtered =
    category === null
      ? (products ?? [])
      : (products ?? []).filter((p) => p.category === category);

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>
        Catalogue
      </Typography>

      <Tabs
        value={category}
        onChange={(_, v: ProductCategory | null) => setCategory(v)}
        sx={{ mb: 3 }}
      >
        {CATEGORY_TABS.map((tab) => (
          <Tab key={String(tab.value)} label={tab.label} value={tab.value} />
        ))}
      </Tabs>

      {isLoading && (
        <Box display="flex" justifyContent="center" py={8}>
          <CircularProgress />
        </Box>
      )}

      {isError && (
        <Alert severity="error">Failed to load products. Please try again.</Alert>
      )}

      {!isLoading && !isError && (
        <Grid container spacing={3}>
          {filtered.map((product) => (
            <Grid key={product.id.value} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
              <ProductCard product={product} />
            </Grid>
          ))}
          {filtered.length === 0 && (
            <Grid size={12}>
              <Typography color="text.secondary">No products found.</Typography>
            </Grid>
          )}
        </Grid>
      )}
    </Container>
  );
}
