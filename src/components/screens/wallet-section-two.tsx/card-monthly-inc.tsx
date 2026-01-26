import { formatCurrency } from '../../../utils/helpers'
import { LeftArrowIcon, RightArrowIcon } from '../../svg/wallet-icons'
import abstracts from '../../../assets/images/abstracts.png'
import CardBalanceSkeleton from '../../skeletons/card-balance-skeleton'
import type { CardBalanceAndMonthlyIncomeProps } from '../../../models/wallet';

// Mock data - i did this because API endpoinmtnts were not provided for card balance/monthly income
const MOCK_CARD_BALANCE = 15309430;
const MOCK_MONTHLY_INCOME = 204000;



const CardBalanceAndMonthlyIncome = ({
  firstName,
  lastName,
  isLoading,
}: CardBalanceAndMonthlyIncomeProps) => {
  if (isLoading) {
    return <CardBalanceSkeleton />;
  }

  const fullName = firstName && lastName ? `${firstName} ${lastName}` : "---";
  return (
     <div className="h-full flex flex-col">
    <div className='bg-white rounded-2xl p-6'>
    <div className=" flex items-center justify-center">
      <div
        style={{
          position: "relative",
          width: "270px",
          height: "400px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: "300px",
            height: "230px",
            backgroundColor: "#F6DDCB",
            borderRadius: "20px",
            transform: "rotate(110deg)",
            top: "40%",
            left: "56%",
            marginLeft: "-150px",
            marginTop: "-115px",
          }}
        />

        <div
          style={{
            position: "absolute",
            width: "270px",
            height: "400px",
            backgroundColor: "#1D1F2C",
            borderRadius: "20px",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            overflow: "hidden",
          }}
        >
          <img
            src={abstracts}
            alt=""
            style={{
              position: "absolute",
              top: 0,
              right: 0,
            }}
          />

          <div className=' absolute top-44 left-5 font-secondary '>
            <div className='mb-4'>
              <p className='text-[rgba(255,255,255,0.6)] text-[12px] font-extralight mb-1 '>Card Number</p>  
              <p className='text-white text-[24px] '>**** **** 2310 5411</p>  
            </div>
              <p className='text-white text-[24px] '>{fullName}</p>  

               <div className='mt-4'>
              <p className='text-[rgba(255,255,255,0.6)] text-[12px] font-extralight mb-1 '>Expiry Date</p>  
              <p className='text-white text-[14px] '>12/24</p>  
            </div>
          
          </div>
        </div>
      </div>
  
    </div>
      <section className='mt-4'>
        <p className='text-text-dark text-[12px] '>Card Balance</p>
        <div className='flex items-center justify-between'>
          <p className='text-text-dark text-[24px] font-semibold font-secondary'>{formatCurrency(MOCK_CARD_BALANCE)}</p>
          <div className='flex gap-2'>
            <RightArrowIcon />
            <LeftArrowIcon />
          </div>
        </div>
      </section>

    </div>

    <div className='bg-white rounded-2xl p-6 mt-4 flex-1'>
      <div className='flex items-center justify-between'>
        <p className='text-text-dark text-[12px] '>Monthly Income</p>
        <button className='text-[12px] text-text-dark flex items-center gap-1 border border-gray-300 rounded-full px-3 py-1 bg-white'>
          Monthly
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
      <div className='flex items-center justify-between mt-3'>
        <p className='text-text-dark text-[24px] font-bold font-secondary'>{formatCurrency(MOCK_MONTHLY_INCOME)}</p>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M3 17L9 11L13 15L21 7" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </div>
    </div>
  )
}

export default CardBalanceAndMonthlyIncome