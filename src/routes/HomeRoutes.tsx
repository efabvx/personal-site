import { ErrorElement } from '@/components/common/ErrorElement';
import { UnderConstruction } from '@/components/pages/UnderConstruction';
import { Route, Routes } from 'react-router-dom';

export const HomeRoutes = (): JSX.Element => {
  return (
    <>
      <Routes>
        <Route path="" element={<UnderConstruction />}></Route>
        <Route path="*" element={<ErrorElement />} />
      </Routes>
    </>
  );
};
