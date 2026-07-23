'use client';

import { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import SideMenu, { menus } from '@/components/side-menu/side-menu';
import { mobileView } from '@/lib/utils';

interface PageBodySectionProps {
  isMenuOpen?: boolean;
  children?: ReactNode;
}

const PageBodySection = ({ isMenuOpen, children }: PageBodySectionProps) => {
  const pathname = usePathname();
  const currentMenu = menus.find((m) => m.link === pathname) ?? null;

  return (
    <section>
      <div className="flex">
        <SideMenu isMenuOpen={!!isMenuOpen} />
        <main
          className={`${isMenuOpen && 'hidden'} xs:block min-h-screen flex-1 bg-[#F5F8FB] xs:pr-9 xs:pt-8 xs:pb-5  xs:pl-6 2xl:pt-8 2xl:pb-14 2xl:pl-8`}
        >
          {currentMenu && currentMenu.viewLabelMobile && (
            <div
              className={`${mobileView} rounded-[6px] my-3 mx-5 py-3.5 px-6 bg-[#FFF] shadow-[0_0_10px_0_rgba(0,0,0,0.05)] text-[#006AEB] text-base not-italic font-normal leading-[100%]`}
            >
              {currentMenu.label}
            </div>
          )}

          {children}
        </main>
      </div>
    </section>
  );
};

export default PageBodySection;
