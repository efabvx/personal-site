import { ErrorElement } from '@/components/common/ErrorElement';
import { Policy } from '@/components/pages/QiitaReader/Policy';
import { Helmet } from 'react-helmet-async';
import { Route, Routes } from 'react-router-dom';

/** `/qiita-reader/` は紹介ページ。ここではなく `public/qiita-reader/index.html` にある。 */
export const QiitaReaderRoutes = (): JSX.Element => {
  return (
    <>
      <Helmet>
        <title>QiitaReader</title>
      </Helmet>
      <Routes>
        <Route path="policy" element={<Policy />} />
        <Route path="*" element={<ErrorElement />} />
      </Routes>
    </>
  );
};
