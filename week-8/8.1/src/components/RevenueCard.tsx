
interface RevenueCardProps {
  title: string;
  showWarning?: boolean;
  orderCount?: number;
  amount: number;
}

export const RevenueCard = ({
  title,
  showWarning,
  orderCount,
  amount
}: RevenueCardProps) => {

  return (
    <div className="bg-white rounded shadow-md p-10">
      <div>
        {title}
        {showWarning ? " ⚠️" : null}
      </div>

      <div className="flex justify-between">
        <div>
          ₹{amount}
        </div>

        {orderCount ? (
          <div>
            {orderCount} order(s) {">"}
          </div>
        ) : null}
      </div>
    </div>
  );
};
