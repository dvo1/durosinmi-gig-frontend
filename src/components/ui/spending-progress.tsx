import * as Progress from "@radix-ui/react-progress";

interface SpendingProgressProps {
  income: number;
  withdrawal: number;
}

const SpendingProgress = ({ income, withdrawal }: SpendingProgressProps) => {
  const total = income + withdrawal;
  const incomePercentage = total > 0 ? (income / total) * 100 : 0;
  const withdrawalPercentage = total > 0 ? (withdrawal / total) * 100 : 0;

  return (
    <div>

      <Progress.Root
        className="relative w-full h-2 bg-gray-200 rounded-full overflow-hidden"
        value={100}
      >
        <div className="flex h-full w-full">
          <div
            className="bg-[#27AE60] h-full transition-all duration-500 ease-out"
            style={{ width: `${incomePercentage}%` }}
          />
          <div
            className="bg-[#E21D00] h-full transition-all duration-500 ease-out"
            style={{ width: `${withdrawalPercentage}%` }}
          />
        </div>
      </Progress.Root>

  
      <div className="flex justify-between mt-3">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#27AE60]" />
          <span className="text-xs text-text-muted">Income</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#E21D00]" />
          <span className="text-xs text-text-muted">Withdrawal</span>
        </div>
      </div>
    </div>
  );
};

export default SpendingProgress;
