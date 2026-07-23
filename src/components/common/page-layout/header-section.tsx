'use client';

import { icons } from '@/assets/icons';
import { mobileView } from '@/lib/utils';
import Link from 'next/link';
import { PAGE_ROUTER_PATH } from '@/const/page-router';

const PageHeaderSection = ({
  isMenuOpen,
  setIsOpenMenu,
}: {
  isMenuOpen: boolean;
  setIsOpenMenu: any;
}) => {
  return (
    <header className="h-14 xs:h-15 2xl:h-20 flex justify-between items-center p-5 xs:pl-23 xs:pr-20 border-gray-200 shadow-[0px_4px_10px_0px_rgba(0,0,0,0.05)] bg-white">
      <div className="w-[50%]">
        <Link
          key="logo"
          href={PAGE_ROUTER_PATH.AiInvestmentAnalysis}
          aria-label="go to home"
        >
          <img src={icons.logoTitle} alt="logo icon" className="w-24 xs:w-44" />
        </Link>
      </div>

      <img
        className={mobileView}
        src={isMenuOpen ? icons.iconXBlack : icons.iconMenu}
        alt="mobile menu button"
        onClick={() => setIsOpenMenu(!isMenuOpen)}
      />

      {/* <button className="text-[14px] font-medium px-4 py-2 rounded-[100px] text-white bg-[#006AEB]">
        로그인 / 회원가입
      </button> */}
      {/* <div className="text-blue-500 xs:text-green-500 2xl:text-red-500">
        반응형 (blue / xs: green / 2xl: red)
      </div> */}
    </header>
  );
};

export default PageHeaderSection;
