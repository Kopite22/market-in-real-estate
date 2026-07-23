import PageLayOut from '@/components/common/page-layout';
import InfoTopLineBox from '@/components/common/component-layout/info/info-top-line-box';
import MainBasicBox from '@/components/common/component-layout/box/main-basic-box';
import TitleBox from '@/components/common/atom/title/title-box';
import LineDivider from '@/components/common/atom/line/line-divider';
import RealEstateRansactionsLineChart from '@/components/chart/real-estate-ransactions-line-chart';
import AiCommentBox from '@/components/ai/ai-comment-box';
import { noMobileView } from '@/lib/utils';

const AiInvestmentAnalysis = () => {
  return (
    <PageLayOut.Container>
      <InfoTopLineBox text="안녕하세요! 부동산이 어려울 땐, ‘마켓인’에서 같이 봐요. 데이터는 우리가 준비했어요, 이제 쉽게 보기만 하세요." />
      <MainBasicBox>
        <TitleBox
          title="부동산 매매 가격 추이, 한눈에 확인하세요!"
          mobileTitle="부동산 매매 가격 추이"
          subText="부동산 거래, 지금 해도 괜찮을까?"
          tootipPositionProps={{ x: 30, y: -35 }}
          tooltipText={
            <div>
              <h1 className="mb-1.5 text-[#000] text-[13px] lg:text-base not-italic font-semibold leading-[120%]">
                ‘주택매매가격지수’란?
              </h1>
              <p className="pb-4 text-[#000] text-[13px] lg:text-base not-italic font-normal leading-[130%]">
                기준시점(2006년 1월) 대비 주택 가격 변화를 나타낸 지표예요.{' '}
                <br />
                <strong> 80이하는 침체, 80-90은 중립, 90 이상은 상승</strong>을
                의미합니다.
              </p>
              <h1 className="mb-1.5 text-[#000] text-[13px] lg:text-base not-italic font-semibold leading-[120%]">
                데이터 기반
              </h1>
              <p className="text-[#000] text-[13px] lg:text-base not-italic font-normal leading-[130%]">
                실제 거래 가격을 바탕으로 계산된 지수로, 호가가 아닌 실거래
                기준이며 월 단위로 업데이트돼요.
              </p>
            </div>
          }
        />
        <LineDivider css={noMobileView} />
        <RealEstateRansactionsLineChart />
      </MainBasicBox>
      <MainBasicBox css="xs:mt-8">
        <AiCommentBox />
      </MainBasicBox>
    </PageLayOut.Container>
  );
};

export default AiInvestmentAnalysis;
