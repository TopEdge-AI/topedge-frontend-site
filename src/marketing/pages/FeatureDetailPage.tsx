import { Navigate, useParams } from 'react-router-dom';
import { resolveFeatureSlug } from '../data/features';
import { getProductPageByFeatureSlug } from '../data/productPages';
import ProductFeaturePage from './ProductFeaturePage';

/** /features/:slug. Every feature has its page content in productPages.ts; old slugs redirect to the current one. */
export default function FeatureDetailPage() {
  const { slug = '' } = useParams();

  if (slug === 'shopify' || slug === 'store-engine') {
    return <Navigate to="/integrations" replace />;
  }

  const canonical = resolveFeatureSlug(slug);
  const page = canonical ? getProductPageByFeatureSlug(canonical) : undefined;

  if (!canonical || !page) {
    return <Navigate to="/features" replace />;
  }
  if (slug !== canonical) {
    return <Navigate to={`/features/${canonical}`} replace />;
  }

  return <ProductFeaturePage pageId={page.id} />;
}
