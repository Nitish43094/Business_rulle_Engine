const Rule3 = () =>{
    return {
        priority : 3,
        isApplicable : (order) => order.dayOfWeek === "WEDNESDAY",
        calculateDiscount : (order) => order.orderTotal * 0.05
    };
}

module.exports = Rule3;