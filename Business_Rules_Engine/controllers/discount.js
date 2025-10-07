const Rule1 = require('../rules/rule1')
const Rule2 = require('../rules/rule2')
const Rule3 = require('../rules/rule3')

const rules = [Rule1(), Rule2(), Rule3()];
exports.discount = async(req,res)=>{
    try{
        const order = req.body
        let finalAmount = order.orderTotal;

        for(const rule of rules){
            if(rule.isApplicable(order)){
                const discount = rule.calculateDiscount(order);
                finalAmount -=discount;
                break;
            }
        }
        res.status(200).json({
            success:true,
            data:finalAmount,
            message:"Order Successfully",
        })
    }catch(err){
        console.log("Somthing is Error");
        res.status(500).json({
            success:false,
            message:err.message
        })
    }

}