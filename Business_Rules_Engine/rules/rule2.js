const Rule2 = () =>{
    return {
        priority : 2,
        isApplicable : (order) => order.orderTotal > 10000,
        calculateDiscount : (order) => 500
    };
}

module.exports = Rule2;