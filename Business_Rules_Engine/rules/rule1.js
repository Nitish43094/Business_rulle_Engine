
const Rule1 = () =>{
    return {
        priority : 1,
        isApplicable : (order) => order.coustomerType === "NEW",
        calculateDiscount : (order) => order.orderTotal * 0.10
    };
}

module.exports = Rule1;