const BloodStockModel = require("../Model/BloodStock.model");

const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

// Blood group ke hisaab se stock dekho
const getStockByGroup = async (req, res) => {
    try {
       
        const bloodGroup = req.params.bloodGroup.trim().toUpperCase();
        if (!BLOOD_GROUPS.includes(bloodGroup)) {
            return res.status(400).json({ message: "Select a valid blood group" });
        }

        const stock = await BloodStockModel.findOne({ bloodGroup });

        if (!stock) {
            return res.status(404).json({ message: `No stock found for ${bloodGroup}` });
        }

        return res.status(200).json({
            bloodGroup: stock.bloodGroup,
            units: stock.units,
            available: stock.units > 0
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Server error" });
    }
};

module.exports = { getStockByGroup };