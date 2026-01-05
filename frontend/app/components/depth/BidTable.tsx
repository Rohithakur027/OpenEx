
const formatQuantity = (quantity: string) => {
    const num = Number(quantity);
    if (num >= 1) {
        return num.toFixed(4); // For values >= 1, show 4 decimal places
    } else {
        return num.toPrecision(6).replace(/\.?0+$/, ''); // For values < 1, show up to 6 significant digits, remove trailing zeros
    }
};

export const BidTable = ({ bids }: {bids: [string, string][]}) => {
    let currentTotal = 0;
    const relevantBids = bids.slice(0, 15);
    const bidsWithTotal: [string, string, number][] = relevantBids.map(([price, quantity]) => [price, quantity, currentTotal += Number(quantity)]);
    const maxTotal = relevantBids.reduce((acc, [_, quantity]) => acc + Number(quantity), 0);

    return <div>
        {bidsWithTotal?.map(([price, quantity, total]) => <Bid maxTotal={maxTotal} total={total} key={price} price={price} quantity={quantity} />)}
    </div>
}

function Bid({ price, quantity, total, maxTotal }: { price: string, quantity: string, total: number, maxTotal: number }) {
    return (
        <div
            style={{
                display: "flex",
                position: "relative",
                width: "100%",
                backgroundColor: "transparent",
                overflow: "hidden",
                height: "24px",
            }}
        >
            <div
                style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: `${(100 * total) / maxTotal}%`,
                    height: "100%",
                    background: "rgba(34, 197, 94, 0.4)",
                    borderRight: "1px solid rgba(34, 197, 94, 0.6)",
                    transition: "width 0.3s ease-in-out",
                }}
            />
            <div className="flex justify-between text-xs w-full px-2 py-1 relative z-10">
                <div className="font-semibold text-green-400 text-right flex-1">
                    {price}
                </div>
                <div className="text-slate-300 text-right flex-1">
                    {formatQuantity(quantity)}
                </div>
                <div className="text-slate-400 text-right flex-1">
                    {total.toFixed(2)}
                </div>
            </div>
        </div>
    );
}
