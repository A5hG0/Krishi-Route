const VEHICLE_RATES = {
  tractor: 25,
  tataAce: 35,
  truck: 60
};

module.exports.calculateProfit = ({ mandi, crop, quantity, distance, vehicle }) => {
  const pricePerQuintal = mandi.prices[crop];
  const revenue = pricePerQuintal * quantity;

  const transportCost = distance * VEHICLE_RATES[vehicle];
  const handlingCost = quantity * 50; // loading + unloading

  const netProfit = revenue - transportCost - handlingCost;

  return {
    mandi: mandi.name,
    revenue,
    transportCost,
    handlingCost,
    netProfit,
    distance
  };
};
