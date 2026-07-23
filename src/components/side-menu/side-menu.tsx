'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { icons } from '@/assets/icons';
import { PAGE_ROUTER_PATH } from '@/const/page-router';
import { noMobileView, mobileView } from '@/lib/utils';

const SideMenu = ({ isMenuOpen }: { isMenuOpen: boolean }) => {
  const currentPath = usePathname();

  return (
    <>
      {isMenuOpen && (
        <aside className={`${mobileView} w-[100%]`}>
          <ul className="mt-6 mx-5 ">
            {menus.map((menu) => {
              const currented = currentPath === menu.link;
              return (
                <Link key={menu.id} href={menu.link}>
                  <li
                    className={`group flex rounded-[10px] py-4 py-2  px-3.5 mb-4 text-center transition-colors ${
                      currented
                        ? 'text-[#006AEB] bg-[#F5F8FB]'
                        : 'text-[#A0A0A0] hover:text-[#006AEB] hover:bg-[#F5F8FB]'
                    }`}
                  >
                    <span
                      aria-hidden
                      className="mr-5 inline-flex h-6 w-6 items-center justify-center"
                      style={{ color: 'inherit' }}
                      dangerouslySetInnerHTML={{ __html: menu.icon }}
                    />
                    <span className="text-base font-semibold leading-[100%]">
                      {menu.label}
                    </span>
                  </li>
                </Link>
              );
            })}
          </ul>
        </aside>
      )}
      {/* -----------------------------mobileView----------------------------- */}
      <aside className={noMobileView}>
        <ul className="mt-8 mb-8 xs:mx-3.5 2xl:mr-2.5 2xl:ml-20">
          {menus.map((menu) => {
            const currented = currentPath === menu.link;
            return (
              <Link key={menu.id} href={menu.link}>
                <li
                  className={`group flex rounded-[100px] py-4 pr-7 lg:pr-20 pl-7 mb-5 text-center transition-colors ${
                    currented
                      ? 'text-[#006AEB] bg-[#F5F8FB]'
                      : 'text-[#A0A0A0] hover:text-[#006AEB] hover:bg-[#F5F8FB]'
                  }`}
                >
                  <span
                    aria-hidden
                    className="mr-5 inline-flex h-6 w-6 items-center justify-center"
                    style={{ color: 'inherit' }}
                    dangerouslySetInnerHTML={{ __html: menu.icon }}
                  />
                  <span className="text-[13px] lg:text-base font-semibold">
                    {menu.label}
                  </span>
                </li>
              </Link>
            );
          })}
        </ul>
      </aside>
    </>
  );
};

export default SideMenu;

export const menus = [
  {
    id: 1,
    label: 'AI 투자 분석',
    icon: icons.iconLocation,
    link: PAGE_ROUTER_PATH.AiInvestmentAnalysis,
    viewLabelMobile: true,
  },
  {
    id: 2,
    label: '경제 지표',
    icon: icons.iconCompany,
    link: PAGE_ROUTER_PATH.EconomicIndicators,
    viewLabelMobile: true,
  },
  {
    id: 3,
    label: '시장 지표',
    icon: icons.iconCoins,
    link: PAGE_ROUTER_PATH.MarketIndicators,
    viewLabelMobile: true,
  },
  {
    id: 4,
    label: '부동산 맵',
    icon: icons.iconHome,
    link: PAGE_ROUTER_PATH.RealEstateMap,
    viewLabelMobile: false,
  },
];
