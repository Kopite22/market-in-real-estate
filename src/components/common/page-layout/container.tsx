'use client';

import { useState } from 'react';
import PageHeaderSection from './header-section';
import PageBodySection from './body-section';
import PageFooterSection from './footer-section';

type Props = {
  children?: React.ReactNode;
};

const PageContainer = ({ children }: Props) => {
  const [isOpenMenu, setIsOpenMenu] = useState(false);

  return (
    <div>
      <PageHeaderSection
        isMenuOpen={isOpenMenu}
        setIsOpenMenu={setIsOpenMenu}
      />
      <PageBodySection isMenuOpen={isOpenMenu}>
        {children}
      </PageBodySection>
      <PageFooterSection />
    </div>
  );
};

export default PageContainer;
